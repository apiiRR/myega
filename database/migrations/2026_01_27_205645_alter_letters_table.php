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
        Schema::table('letters', function (Blueprint $table) {
            
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('letters', function (Blueprint $table) {
            $table->foreignId('letter_template_id')
            ->constrained('letter_templates')
            ->dropNullOnDelete();

            $table->foreignId('resident_id')
            ->constrained('residents')
            ->dropNullOnDelete();

            $table->json('resident_snapshot')->dropNullOnDelete();
            $table->json('village_snapshot');
            $table->json('official_snapshot');
            $table->string('title');
            $table->string('letter_number')->unique()->nullable();
            $table->string('reference')->unique();
            $table->enum('status', [
                'pending',
                'approved',
                'rejected',
            ]);
            $table->json('payload');
        });
    }
};
