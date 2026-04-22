<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    function get() {
        
    }

    function get_(Product $product) {
        return Inertia::render('Frontend/Checkout', [
            'product' => $product
        ]);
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

    function post_(Request $request, $id) {
        $product = Product::findOrFail($id);

        $qty = $request->qty;
        $total = $product->price * $qty;

        // 🔹 Buat order dulu
        $order = Order::create([
            'user_id' => auth()->id(),
            'order_code' => 'ORDER-' . Str::upper(Str::random(8)),
            'total_price' => $total,
            'status' => 'pending'
        ]);

        // 🔹 Setup Midtrans
        \Midtrans\Config::$serverKey = config('services.midtrans.server_key');
        \Midtrans\Config::$isProduction = config('services.midtrans.is_production');

        // 🔹 Data ke Midtrans
        $params = [
            'transaction_details' => [
                'order_id' => $order->order_code,
                'gross_amount' => $total,
            ],
            'customer_details' => [
                'name' => auth()->user()->name,
                'email' => auth()->user()->email,
            ],
        ];

        $snapToken = \Midtrans\Snap::getSnapToken($params);

        // simpan token
        $order->update([
            'midtrans_snap_token' => $snapToken
        ]);

        return redirect('/payment/' . $order->id);
    }
}
