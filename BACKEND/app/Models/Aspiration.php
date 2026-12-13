<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Aspiration extends Model
{
    protected $fillable = [
        'category_id',
        'tracking_code',
        'title',
        'description',
        'identity_type',
        'status',
        'rejection_reason',
        'submitted_at',
    ];

    public function category(){
        return $this->belongsTo(Category::class);
    }
    public function identity(){
        return $this->hasOne(AspirationIdentity::class);
    }
    public function accessToken(){
        return $this->hasOne(AspirationAccessToken::class);
    }
    public function responses(){
        return $this->hasMany(AspirationResponse::class);
    }
    public function statusHistories(){
        return $this->hasMany(AspirationStatusHistory::class);
    }
    protected function casts(){
        return ['submitted_at' => 'datetime'];
    }
}
