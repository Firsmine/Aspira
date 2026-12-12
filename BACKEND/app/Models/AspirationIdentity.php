<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AspirationIdentity extends Model
{
    protected $fillable = [
        'aspiration_id',
        'sender_name',
        'sender_class',
        'contact',
    ];

    public function aspiration(){
        return $this->belongsTo(Aspiration::class);
    }
}
