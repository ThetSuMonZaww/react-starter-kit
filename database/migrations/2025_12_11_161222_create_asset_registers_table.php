<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('asset_registers', function (Blueprint $table) {
            $table->id();

            $table->unsignedBigInteger('category_id');
            $table->unsignedBigInteger('group_id');
            $table->unsignedBigInteger('asset_class_id');

            $table->string('identity_code', 50)->unique(); // AS-00001
            $table->string('asset_code', 50)->unique(); // AS-IT-00001
            $table->string('name'); // Laptop Dell
            $table->date('purchase_date');
            $table->date('acquisition_date');
            
            // Cost and quantity
            $table->integer('quantity')->default(1);
            $table->decimal('unit_cost', 18, 2);
            $table->decimal('total_cost', 18, 2); // qty × unit_cost

            // Depreciation
            $table->decimal('depreciation_rate', 5, 2); // 20%
            $table->integer('useful_life')->nullable(); // years

            // location
            $table->unsignedBigInteger('branch_id'); 
            $table->unsignedBigInteger('department_id'); 

            $table->enum('condition', ['active', 'disposed', 'maintenance'])->default('active'); // active, disposed, maintenance


            $table->text('remark')->nullable();

            $table->unsignedBigInteger('created_by');
            $table->unsignedBigInteger('updated_by')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('asset_registers');
    }
};
