<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ProductController extends Controller
{
    function get() {
        
    }

    function get_($id) {
        $product = Product::with('category')->find($id);
        // $ordercode = 'ORDER-' . Str::upper(Str::random(8));

        // return response()->json($product);
        return Inertia::render('Frontend/ProductDetail', [
            'product' => $product,
            // 'ordercode' => $ordercode
        ]);
    }
}
