<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function get()
    {
       // 🔹 ambil order user
        $orders = auth()->user()
                    ->orders()
                    ->with('items') // 🔥 penting
                    ->latest()
                    ->get();

        // 🔥 setup midtrans
        \Midtrans\Config::$serverKey = config('services.midtrans.server_key');
        \Midtrans\Config::$isProduction = config('services.midtrans.is_production');

        // 🔥 cek semua yang pending
        foreach ($orders as $order) {
            if ($order->status === 'pending') {

                try {
                    $status = \Midtrans\Transaction::status($order->order_code);

                    $map = [
                        'settlement' => 'paid',
                        'pending' => 'pending',
                        'expire' => 'expired',
                        'cancel' => 'cancelled',
                        'deny' => 'failed',
                    ];

                    $oldStatus = $order->status;

                    $newStatus = $map[$status->transaction_status] ?? 'pending';

                    $order->update([
                        'status' => $newStatus
                    ]);

                    if ($oldStatus !== 'paid' && $newStatus === 'paid') {

                        $order->reduceStock();
                    }



                } catch (\Exception $e) {
                    // biar tidak crash kalau midtrans error
                    continue;
                }
            }
        }

        // 🔁 ambil ulang data terbaru
        $orders = auth()->user()
                ->orders()
                ->with('items') // 🔥 penting
                ->latest()
                ->get();

        return Inertia::render('Frontend/Orders', [
            'orders' => $orders
        ]);
    }

    public function download($id)
    {
        $order = Order::with(['items.product', 'user'])->findOrFail($id);

        $pdf = Pdf::loadView('pdf.invoice', [
            'order' => $order
        ]);

        return $pdf->download('invoice-' . $order->order_code . '.pdf');
    }
}
