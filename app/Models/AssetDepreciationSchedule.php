<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AssetDepreciationSchedule extends Model
{
    //
    protected $fillable = [
                            'asset_register_id', 
                            'financial_year',
                            'year_no',
                            'depreciation_date',
                            'depreciation_amount',
                            'accumulated_depreciation',
                            'book_value'
    ];

    public function asset_register_schedules()
    {
        return $this->belongsTo(AssetRegister::class, 'asset_register_id');
    }
}
