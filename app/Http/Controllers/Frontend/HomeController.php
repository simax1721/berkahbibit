<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    function get() {
        $products = Product::latest()->get();
        return Inertia::render('Frontend/Home', [
            'products' => $products
        ]);
    }

    
}
