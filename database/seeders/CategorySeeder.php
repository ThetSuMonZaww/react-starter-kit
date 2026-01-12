<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Electronic Equipment',
                'code' => 'ELC',
                'depreciation_rate' => 20.00,
                'description' => 'All electronic devices like computers, printers, and projectors.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Furniture',
                'code' => 'FUR',
                'depreciation_rate' => 10.00,
                'description' => 'Office and house furniture including tables, chairs, and cabinets.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Property / Buildings',
                'code' => 'PRP',
                'depreciation_rate' => 5.00,
                'description' => 'Land and buildings owned by the company.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Infrastructure',
                'code' => 'INF',
                'depreciation_rate' => 8.00,
                'description' => 'Infrastructure-related assets such as network systems and cabling.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Vehicles',
                'code' => 'VEH',
                'depreciation_rate' => 15.00,
                'description' => 'All company vehicles including cars, motorcycles, and trucks.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        DB::table('categories')->insert($categories);
    }
}
