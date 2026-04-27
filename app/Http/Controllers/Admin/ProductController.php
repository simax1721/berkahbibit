<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function get_index(Request $request)
    {
        $query = Product::query();

        // 🔍 SEARCH
        if ($request->search) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        $products = $query->with('category')->latest()->paginate(10)->withQueryString();

        // return $products;

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
            'filters' => $request->only('search')
        ]);
    }

    public function get_create()
    {
        return Inertia::render('Admin/Products/Create', [
            'categories' => Category::all()
        ]);
    }

    public function post_index(Request $request)
    {
       $request->validate([
            'name' => 'required',
            'category_id' => 'nullable|numeric',
            'price' => 'required|numeric',
            'stock' => 'required|numeric',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:5120',
            'embed_code' => 'nullable',
        ]);

        $data = $request->only(['name', 'price', 'category_id', 'stock', 'embed_code', 'description']);

        $data['category_id'] = $data['category_id'] ;

        // return $data;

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
            'product' => $product,
            'categories' => Category::all()
        ]);
    }

    public function post_(Request $request, Product $product)
    {
        $request->validate([
            'name' => 'required',
            'category_id' => 'nullable',
            'price' => 'required|numeric',
            'stock' => 'required|numeric',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:5120',
            'embed_code' => 'nullable'
        ]);

        $data = $request->only(['name', 'price', 'category_id', 'stock',  'embed_code', 'description']);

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
