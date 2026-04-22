<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    function get_(Order $order) {
        return inertia('Frontend/Payment', [
            'order' => $order,
            'clientKey' => config('services.midtrans.client_key')
        ]);
    }

    
}
