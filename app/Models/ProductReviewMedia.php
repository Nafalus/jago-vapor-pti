<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Notifications\Notifiable;

class ProductReviewMedia extends Model
{
    use HasFactory, Notifiable, SoftDeletes;

    public $guarded = ['id'];

    public function review()
    {
        return $this->belongsTo(ProductReview::class, 'product_review_id');
    }
}
