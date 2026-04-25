<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Carbon\Carbon;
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
       
        $produks = Product::count();
        $orders = Order::count();

        // 🔹 grafik 7 hari terakhir
        $chart = collect(range(6, 0))->map(function ($i) {
            $date = Carbon::now()->subDays($i)->format('Y-m-d');

            return [
                'date' => $date,
                'total' => Order::whereDate('created_at', $date)->count()
            ];
        });

        // 🔹 status summary
        $status = [
            'paid' => Order::where('status', 'paid')->count(),
            'pending' => Order::where('status', 'pending')->count(),
            'draft' => Order::where('status', 'draft')->count(),
            'expired' => Order::where('status', 'expired')->count(),
        ];

        // return response()->json([
        //     'widget' => compact('produks', 'orders'),
        //     'chart' => $chart,
        //     'status' => $status
        // ]);

        return Inertia::render('Admin/Dashboard', [
            'widget' => compact('produks', 'orders'),
            'chart' => $chart,
            'status' => $status
        ]);
    
    }

    public function post_logout()
    {
        Auth::guard('admin')->logout();
        return redirect()->route('admin.get_login');
    }
}
