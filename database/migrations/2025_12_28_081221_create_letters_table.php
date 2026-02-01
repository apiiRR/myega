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
        Schema::create('letters', function (Blueprint $table) {
            $table->id();
            $table->foreignId('letter_template_id')->nullable()
                ->constrained('letter_templates');

            $table->foreignId('user_id')
                ->constrained('users');

            $table->json('user_snapshot');
            $table->json('destination_snapshot');
            $table->string('title');
            $table->string('letter_number')->unique()->nullable();
            $table->string('reference')->unique();
            $table->enum('status', [
                'pending',
                'approved',
                'rejected',
            ]);
            $table->json('meta')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('letters');
    }
};
