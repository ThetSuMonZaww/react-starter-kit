<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\AssetClass;
use App\Models\Group;

class AssetClassSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Classes mapped by group code
        $classesByGroup = [
            'COM' => [
                ['name' => 'Laptops', 'code' => 'LPT'],
                ['name' => 'Desktops', 'code' => 'DST'],
                ['name' => 'Servers', 'code' => 'SRV'],
            ],
            'PRN' => [
                ['name' => 'Laser Printers', 'code' => 'LPR'],
                ['name' => 'Inkjet Printers', 'code' => 'IPR'],
            ],
            'PRJ' => [
                ['name' => 'LCD Projectors', 'code' => 'LCD'],
                ['name' => 'DLP Projectors', 'code' => 'DLP'],
            ],
            'OFF' => [
                ['name' => 'Tables', 'code' => 'TBL'],
                ['name' => 'Chairs', 'code' => 'CHR'],
            ],
            'HOU' => [
                ['name' => 'Beds', 'code' => 'BED'],
                ['name' => 'Cabinets', 'code' => 'CAB'],
            ],
            'BLD' => [
                ['name' => 'Office Buildings', 'code' => 'OFB'],
                ['name' => 'Warehouses', 'code' => 'WRH'],
            ],
            'LND' => [
                ['name' => 'Industrial Land', 'code' => 'IND'],
                ['name' => 'Agriculture Land', 'code' => 'AGR'],
            ],
            'NET' => [
                ['name' => 'Routers', 'code' => 'RTR'],
                ['name' => 'Switches', 'code' => 'SWT'],
            ],
            'CAB' => [
                ['name' => 'Fiber Cables', 'code' => 'FBR'],
                ['name' => 'Copper Cables', 'code' => 'CPR'],
            ],
            'CAR' => [
                ['name' => 'Sedan Cars', 'code' => 'SED'],
                ['name' => 'SUV Cars', 'code' => 'SUV'],
            ],
            'MOT' => [
                ['name' => 'Standard Bikes', 'code' => 'STB'],
                ['name' => 'Electric Bikes', 'code' => 'ELB'],
            ],
            'TRK' => [
                ['name' => 'Light Trucks', 'code' => 'LTK'],
                ['name' => 'Heavy Trucks', 'code' => 'HTK'],
            ],
        ];

        foreach ($classesByGroup as $groupCode => $classes) {

            // Find group by code
            $group = Group::where('code', $groupCode)->first();

            if (!$group) {
                continue;
            }

            foreach ($classes as $cls) {
                AssetClass::create([
                    'name' => strtoupper($cls['name']),
                    'code' => strtoupper($cls['code']),
                    'group_id' => $group->id,
                    'description' => $cls['name'] . ' assets',
                ]);
            }
        }
    }
}
