<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    function get() {
        
    }

    function get_(Product $product) {
        return Inertia::render('Frontend/ProductDetail', [
            'product' => $product
        ]);
    }
}
