<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AspirationStatusHistory extends Model
{
    protected $fillable = [
        'aspiration_id',
        'changed_by',
        'old_status',
        'new_status',
        'note'
    ];

    public function aspiration(){
        return $this->belongsTo(Aspiration::class);
    }
    public function admin(){
        return $this->belongsTo(User::class, 'admin_id');
    }
}
