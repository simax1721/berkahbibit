<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }


    public function reduceStock()
    {
        $this->load('items.product');

        foreach ($this->items as $item) {

            // skip kalau product tidak ada
            if (!$item->product) {
                continue;
            }

            // 🔥 cegah stok minus
            if ($item->product->stock < $item->qty) {

                throw new \Exception(
                    "Stock produk {$item->product->name} tidak cukup"
                );
            }

            // 🔥 kurangi stock
            $item->product->decrement(
                'stock',
                $item->qty
            );
        }
    }
    
    public function recalculateTotal()
    {
        $this->update([
            'total_price' => $this->items()->sum('subtotal')
        ]);
    }

    function user() {
        return $this->belongsTo(User::class);
    }
}
