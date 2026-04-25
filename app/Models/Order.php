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
