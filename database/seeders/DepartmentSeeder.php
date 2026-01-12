<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DepartmentSeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();

        $departments = [
            ['department_name' => 'Admin Dept', 'branch_id' => 1],
            ['department_name' => 'HR Dept', 'branch_id' => 1],
            ['department_name' => 'Currency Dept', 'branch_id' => 1],
            ['department_name' => 'FE Dept', 'branch_id' => 1],
            ['department_name' => 'Chairman Room', 'branch_id' => 1],
            ['department_name' => 'C-Level Room', 'branch_id' => 1],
            ['department_name' => 'IT Dept', 'branch_id' => 1],
            ['department_name' => 'Loan-HO', 'branch_id' => 1],
            ['department_name' => 'Risk Dept', 'branch_id' => 1],
            ['department_name' => 'Digital Banking Dept', 'branch_id' => 1],
            ['department_name' => 'Marketing Dept', 'branch_id' => 1],
            ['department_name' => 'Operation-HO Dept', 'branch_id' => 1],
            ['department_name' => 'Finance Dept', 'branch_id' => 1],
            ['department_name' => 'C-Level & Meeting Room', 'branch_id' => 1],
            ['department_name' => 'Admin Dept', 'branch_id' => 43],
            ['department_name' => 'HR Dept', 'branch_id' => 43],
            ['department_name' => 'Currency Dept', 'branch_id' => 43],
            ['department_name' => 'FE Dept', 'branch_id' => 43],
            ['department_name' => 'Chairman Room', 'branch_id' => 43],
            ['department_name' => 'C-Level Room', 'branch_id' => 43],
            ['department_name' => 'IT Dept', 'branch_id' => 43],
            ['department_name' => 'Loan-HO', 'branch_id' => 43],
            ['department_name' => 'Risk Dept', 'branch_id' => 43],
            ['department_name' => 'Digital Banking Dept', 'branch_id' => 43],
            ['department_name' => 'Marketing Dept', 'branch_id' => 43],
            ['department_name' => 'Operation-HO Dept', 'branch_id' => 43],
            ['department_name' => 'Finance Dept', 'branch_id' => 43],
            ['department_name' => 'C-Level & Meeting Room', 'branch_id' => 43],
        ];

        DB::table('departments')->insert(
            collect($departments)->map(function ($dept) use ($now) {
                return array_merge($dept, [
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            })->toArray()
        );
    }
}
