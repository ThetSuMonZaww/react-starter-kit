<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('roles')->insert([
            [
                'name' => 'admin',
                'description' => 'Full access to manage system settings and all modules',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'report_viewer',
                'description' => 'Can only view reports and analytics',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'auditor',
                'description' => 'Responsible for auditing and compliance checks',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'support_staff',
                'description' => 'Provides technical or customer support assistance',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'guest',
                'description' => 'Limited access role for external or demo users',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
