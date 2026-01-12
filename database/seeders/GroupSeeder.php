<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Group;
use App\Models\Category;

class GroupSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Fetch all categories
        $categories = Category::all();
        // Define groups depending on category
        $groupsByCategory = [
            'ELC' => [
                ['name' => 'Computers', 'code' => 'COM'],
                ['name' => 'Printers', 'code' => 'PRN'],
                ['name' => 'Projectors', 'code' => 'PRJ'],
            ],
            'FUR' => [
                ['name' => 'Office Furniture', 'code' => 'OFF'],
                ['name' => 'House Furniture', 'code' => 'HOU'],
            ],
            'PRP' => [
                ['name' => 'Buildings', 'code' => 'BLD'],
                ['name' => 'Lands', 'code' => 'LND'],
            ],
            'INF' => [
                ['name' => 'Network Devices', 'code' => 'NET'],
                ['name' => 'Cabling', 'code' => 'CAB'],
            ],
            'VEH' => [
                ['name' => 'Cars', 'code' => 'CAR'],
                ['name' => 'Motorcycles', 'code' => 'MOT'],
                ['name' => 'Trucks', 'code' => 'TRK'],
            ],
        ];

        foreach ($categories as $category) {
            $categoryCode = strtoupper($category->code);

            if (!isset($groupsByCategory[$categoryCode])) {
                continue;
            }

            foreach ($groupsByCategory[$categoryCode] as $groupData) {
                $group = Group::create([
                    'name' => strtoupper(str_replace(' ', '', $groupData['name'])),
                    'code' => strtoupper(str_replace(' ', '', $groupData['code'])),
                    'category_id' => $category->id,
                    'description' => $groupData['name'] . ' group',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }
}
