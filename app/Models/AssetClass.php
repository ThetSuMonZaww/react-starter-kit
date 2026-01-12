<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AssetClass extends Model
{
    protected $fillable = [
        'name',
        'code',
        'group_id',
        'description',
    ];

    public function group()
    {
        return $this->belongsTo(Group::class);
    }
}
