<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AspirationAccessToken extends Model
{
    protected $fillable = [
        'aspiration_id',
        'token_hash'
    ];

    public function aspiration(){
        return $this->belongsTo(Aspiration::class);
    }
}
