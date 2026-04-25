<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    public function product()
    {
        return $this->belongsTo(Product::class);
        }
        
    function order() {
        return $this->belongsTo(Order::class); 
    }

    protected static function booted()
    {
        static::saved(function ($item) {
            $item->order->recalculateTotal();
        });

        static::deleted(function ($item) {
            $item->order->recalculateTotal();
        });
    }
}
