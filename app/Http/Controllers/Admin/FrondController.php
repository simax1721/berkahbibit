<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class FrondController extends Controller
{

    public function __construct()
    {
        $this->middleware('auth:admin')->only(['get_dashboard', 'post_logout']);
    }

    function get_index() {
        return redirect('/admin/dashboard');
    }

    public function get_login()
    {
        return inertia('Admin/Login');
    }

    public function post_login(Request $request)
    {
        $credentials = $request->only('email', 'password');

        if (Auth::guard('admin')->attempt($credentials)) {
            return redirect()->route('admin.get_dashboard');
        }

        return back()->withErrors([
            'email' => 'Login gagal'
        ]);
    }

    public function get_dashboard()
    {
        // return inertia('Admin/Dashboard');
        $produks = Product::count();
        $orders = Order::count();
        $widget = [
            'produks' => $produks,
            'orders' => $orders,
        ];
        return Inertia::render('Admin/Dashboard', [ 
            'widget' => $widget
        ]);
    }

    public function post_logout()
    {
        Auth::guard('admin')->logout();
        return redirect()->route('admin.get_login');
    }
}
