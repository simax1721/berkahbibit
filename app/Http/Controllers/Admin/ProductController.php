<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function get_index()
    {
        // $products = Product::latest()->paginate(10);
        $products = Product::latest()->get();

        return Inertia::render('Admin/Products/Index', [
            'products' => $products
        ]);
    }

    public function get_create()
    {
        return Inertia::render('Admin/Products/Create');
    }

    public function post_index(Request $request)
    {
       $request->validate([
            'name' => 'required',
            'price' => 'required|numeric',
            'stock' => 'required|numeric',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:5120',
        ]);

        $data = $request->only(['name', 'price', 'stock', 'description']);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        Product::create($data);

        return redirect()->route('admin.products.get_index')
            ->with('success', 'Produk berhasil ditambahkan');
    }

    public function get_edit(Product $product)
    {
        return Inertia::render('Admin/Products/Edit', [
            'product' => $product
        ]);
    }

    public function post_(Request $request, Product $product)
    {
        $request->validate([
            'name' => 'required',
            'price' => 'required|numeric',
            'stock' => 'required|numeric',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:5120',
        ]);

        $data = $request->only(['name', 'price', 'stock', 'description']);

        if ($request->hasFile('image')) {

            // hapus gambar lama
            if ($product->image && file_exists(storage_path('app/public/' . $product->image))) {
                unlink(storage_path('app/public/' . $product->image));
            }

            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $product->update($data);

        return redirect()->route('admin.products.get_index')
            ->with('success', 'Produk berhasil diupdate');
    }

    public function delete_index(Product $product)
    {
        $product->delete();

        return back()->with('success', 'Produk dihapus');
    }
}
