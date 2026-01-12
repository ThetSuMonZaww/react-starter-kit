<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $this->call(BranchSeeder::class);
        $this->call(DepartmentSeeder::class);
        $this->call(RoleSeeder::class);
        $this->call(CategorySeeder::class);
        $this->call(GroupSeeder::class);
        $this->call(AssetClassSeeder::class);

        User::firstOrCreate(
            [
                'fullname' => 'Test User',
                'username' => 'testuser',
                'password' => 'password',
                'role_id' => 1,
                'branch_id' => 1,
                'department_id' => 1,
                // 'email_verified_at' => now(),
            ]
        );
    }
}
