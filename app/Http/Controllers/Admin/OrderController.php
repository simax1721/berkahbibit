<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function get_index(Request $request)
    {
        $query = Order::with('user')
            ->withCount('items');

        // 🔍 SEARCH
        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('order_code', 'like', '%' . $request->search . '%')
                ->orWhereHas('user', function ($u) use ($request) {
                    $u->where('name', 'like', '%' . $request->search . '%');
                });
            });
        }

        $orders = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders,
            'filters' => $request->only('search')
        ]);
    }

    public function get_($id)
{
    $order = Order::with(['user', 'items.product'])
        ->findOrFail($id);

    return Inertia::render('Admin/Orders/Show', [
        'order' => $order
    ]);
}
}
