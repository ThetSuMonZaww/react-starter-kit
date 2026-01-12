<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AssetRegister extends Model
{
    protected $fillable = [
        'category_id',
        'group_id',
        'asset_class_id',
        'branch_id',
        'department_id',
        'identity_code',
        'asset_code',
        'name',
        'purchase_date',
        'acquisition_date',
        'quantity',
        'unit_cost',
        'total_cost',
        'depreciation_rate',
        'useful_life',
        'remark',
        'created_by',
        'updated_by',
        'condition',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    public function group()
    {
        return $this->belongsTo(Group::class, 'group_id');
    }

    public function assetClass()
    {
        return $this->belongsTo(AssetClass::class, 'asset_class_id');
    }

    public function branch()
    {
        return $this->belongsTo(Branch::class);
    }

    public function department()
    {
        return $this->belongsTo(Department::class);
    }

    public function depreciationSchedules()
    {
        return $this->hasMany(AssetDepreciationSchedule::class);
    }
}
