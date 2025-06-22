<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Notifications\Notifiable;

class ProductReview extends Model
{
    use HasFactory, Notifiable, SoftDeletes;

    public $guarded = ['id'];

    public function media()
    {
        return $this->hasMany(ProductReviewMedia::class, 'product_review_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function transaction()
    {
        return $this->belongsTo(Transaction::class);
    }
}
