<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('team_members', function (Blueprint $table) {
            $table->string('full_name')->nullable()->after('name');
            $table->string('sinta_url')->nullable()->after('linkedin_url');
            $table->string('scholar_url')->nullable()->after('sinta_url');
        });
    }

    public function down(): void
    {
        Schema::table('team_members', function (Blueprint $table) {
            $table->dropColumn(['full_name', 'sinta_url', 'scholar_url']);
        });
    }
};
