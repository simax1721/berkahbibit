<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    // function get() {
        
    // }

    public function get_(Request $request)
    {
        // 🔹 1. cari order dari ordercode (prioritas)
        if ($request->ordercode) {
            $order = Order::where('order_code', $request->ordercode)
                ->where('user_id', auth()->id())
                ->with('items.product')
                ->first();

            if ($order) {
                return Inertia::render('Frontend/Checkout', [
                    'order' => $order
                ]);
            }
        }

        // 🔹 2. kalau tidak ada → cari draft milik user
        $order = Order::where('user_id', auth()->id())
            ->where('status', 'draft')
            ->with('items.product')
            ->first();

        // 🔹 3. kalau belum ada draft → buat baru
        if (!$order) {
            $order = Order::create([
                'user_id' => auth()->id(),
                'order_code' => 'ORDER-' . Str::upper(Str::random(8)),
                'status' => 'draft',
                'total_price' => 0
            ]);
        }

        // 🔹 4. ambil product dari request
        if ($request->product_id) {
            $product = Product::find($request->product_id);

            if ($product) {
                $qty = $request->qty ?? 1;

                $item = $order->items()
                    ->where('product_id', $product->id)
                    ->first();

                if ($item) {
                    $item->increment('qty', $qty);
                    $item->update([
                        'subtotal' => $item->price * $item->qty
                    ]);
                } else {
                    $order->items()->create([
                        'product_id' => $product->id,
                        'qty' => $qty,
                        'price' => $product->price,
                        'subtotal' => $product->price * $qty
                    ]);
                }
            }
        }

        // 🔹 5. update total order
        $total = $order->items()->sum('subtotal');

        $order->update([
            'total_price' => $total
        ]);

        return Inertia::render('Frontend/Checkout', [
            'order' => $order->load('items.product')
        ]);
    }

    public function post_updateItem($id, Request $request)
    {
        $request->validate([
            'qty' => 'required|integer|min:1'
        ]);

        $item = OrderItem::where('id', $id)
            ->whereHas('order', function ($q) {
                $q->where('user_id', auth()->id())
                ->where('status', 'draft');
            })
            ->firstOrFail();

        // 🔹 update item
        $item->update([
            'qty' => $request->qty,
            'subtotal' => $item->price * $request->qty
        ]);

        // 🔹 HITUNG ULANG TOTAL ORDER
        // $order = $item->order;

        // $total = $order->items()->sum('subtotal');

        // $order->update([
        //     'total_price' => $total
        // ]);

        // return response()->json([
        //     'success' => true,
        //     'total' => $total
        // ]);
    }

    public function post_deleteItem($id)
    {
        $item = OrderItem::where('id', $id)
            ->whereHas('order', function ($q) {
                $q->where('user_id', auth()->id())
                ->where('status', 'draft');
            })
            ->firstOrFail();

        $order = $item->order;

        // 🔥 hapus item
        $item->delete();

        // 🔹 update total
        $order->update([
            'total_price' => $order->items()->sum('subtotal')
        ]);

        // return response()->json([
        //     'success' => true
        // ]);
    }





    public function post_payback($id)
    {
        $order = Order::findOrFail($id);

        \Midtrans\Config::$serverKey = config('services.midtrans.server_key');
        \Midtrans\Config::$isProduction = config('services.midtrans.is_production');

        try {
            $status = \Midtrans\Transaction::status($order->order_code);

            $map = [
                'settlement' => 'paid',
                'pending' => 'pending',
                'expire' => 'expired',
                'cancel' => 'cancelled',
                'deny' => 'failed',
            ];

            $order->update([
                'status' => $map[$status->transaction_status] ?? 'pending'
            ]);

            // kalau sudah bayar
            if ($status->transaction_status === 'settlement') {
                return redirect('/orders')->with('success', 'Sudah dibayar');
            }

        } catch (\Exception $e) {

            // 🔥 HANDLE ERROR "Transaction doesn't exist"
            if (str_contains($e->getMessage(), 'Transaction doesn\'t exist')) {
                
                // artinya user belum pilih metode pembayaran
                return redirect('/payment/' . $order->id)
                    ->with('info', 'Silakan lanjutkan pembayaran');
            }

            // error lain
            return back()->with('error', 'Terjadi kesalahan saat cek pembayaran');
        }

        return redirect('/payment/' . $order->id);
    }

    public function post(Request $request)
    {

        // dd($request->all());
        // 🔹 ambil order draft user
        $order = Order::where('id', $request->order_id)
            ->where('user_id', auth()->id())
            ->where('status', 'draft')
            ->firstOrFail();

        // 🔹 hitung ulang total (biar aman)
        $total = $order->items()->sum('subtotal');

        $order->update([
            'total_price' => $total,
            'status' => 'pending'
        ]);

        // 🔹 setup Midtrans
        \Midtrans\Config::$serverKey = config('services.midtrans.server_key');
        \Midtrans\Config::$isProduction = config('services.midtrans.is_production');

        // 🔹 item details (BIAR MUNCUL DI SNAP 🔥)
        $items = [];

        foreach ($order->items as $item) {
            $items[] = [
                'id' => $item->product_id,
                'price' => $item->price,
                'quantity' => $item->qty,
                'name' => $item->product->name
            ];

            
        }

        // 🔹 params midtrans
        $params = [
            'transaction_details' => [
                'order_id' => $order->order_code,
                'gross_amount' => $total,
            ],
            'item_details' => $items, // 🔥 penting
            'customer_details' => [
                'name' => auth()->user()->name,
                'email' => auth()->user()->email,
            ],
        ];

        $snapToken = \Midtrans\Snap::getSnapToken($params);

        $order->update([
            'midtrans_snap_token' => $snapToken
        ]);

        return redirect('/payment/' . $order->id);
    }
}
