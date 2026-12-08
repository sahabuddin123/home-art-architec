<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('services', function (Blueprint $table) {
            $table->json('process_steps_bn')->nullable()->after('deliverables_en');
            $table->json('process_steps_en')->nullable()->after('process_steps_bn');
            $table->json('required_docs_bn')->nullable()->after('process_steps_en');
            $table->json('required_docs_en')->nullable()->after('required_docs_bn');
            $table->string('starting_rate_bn')->nullable()->after('estimated_timeline_en');
            $table->string('starting_rate_en')->nullable()->after('starting_rate_bn');
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->string('client_bn')->nullable()->after('title_en');
            $table->string('client_en')->nullable()->after('client_bn');
            $table->string('foundation_bn')->nullable()->after('floors_en');
            $table->string('foundation_en')->nullable()->after('foundation_bn');
            $table->string('structural_system_bn')->nullable()->after('foundation_en');
            $table->string('structural_system_en')->nullable()->after('structural_system_bn');
            $table->text('challenge_bn')->nullable()->after('summary_en');
            $table->text('challenge_en')->nullable()->after('challenge_bn');
            $table->text('solution_bn')->nullable()->after('challenge_en');
            $table->text('solution_en')->nullable()->after('solution_bn');
        });

        Schema::create('articles', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('slug')->unique();
            $table->string('category')->default('engineering');
            $table->string('category_label_bn');
            $table->string('category_label_en');
            $table->string('title_bn');
            $table->string('title_en');
            $table->text('excerpt_bn');
            $table->text('excerpt_en');
            $table->json('sections_bn');
            $table->json('sections_en');
            $table->json('key_takeaways_bn')->nullable();
            $table->json('key_takeaways_en')->nullable();
            $table->string('image');
            $table->string('author_bn')->default('ইঞ্জিঃ রেজাউল হক (IDEB #57239)');
            $table->string('author_en')->default('Engr. Rezaul Hoque (IDEB #57239)');
            $table->string('read_time_bn')->default('৫ মিনিট পড়া');
            $table->string('read_time_en')->default('5 min read');
            $table->string('published_date')->default('2026-12-01');
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('testimonials', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('client_name_bn');
            $table->string('client_name_en');
            $table->string('role_bn');
            $table->string('role_en');
            $table->string('location_bn');
            $table->string('location_en');
            $table->string('project_type_bn');
            $table->string('project_type_en');
            $table->text('quote_bn');
            $table->text('quote_en');
            $table->unsignedTinyInteger('rating')->default(5);
            $table->boolean('is_nrb')->default(false);
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('design_packages', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('slug')->unique();
            $table->string('badge_bn')->nullable();
            $table->string('badge_en')->nullable();
            $table->string('name_bn');
            $table->string('name_en');
            $table->string('ideal_for_bn');
            $table->string('ideal_for_en');
            $table->string('rate_label_bn');
            $table->string('rate_label_en');
            $table->string('unit_bn');
            $table->string('unit_en');
            $table->json('features_bn');
            $table->json('features_en');
            $table->boolean('highlighted')->default(false);
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('design_packages');
        Schema::dropIfExists('testimonials');
        Schema::dropIfExists('articles');

        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn([
                'client_bn', 'client_en',
                'foundation_bn', 'foundation_en',
                'structural_system_bn', 'structural_system_en',
                'challenge_bn', 'challenge_en',
                'solution_bn', 'solution_en',
            ]);
        });

        Schema::table('services', function (Blueprint $table) {
            $table->dropColumn([
                'process_steps_bn', 'process_steps_en',
                'required_docs_bn', 'required_docs_en',
                'starting_rate_bn', 'starting_rate_en',
            ]);
        });
    }
};
