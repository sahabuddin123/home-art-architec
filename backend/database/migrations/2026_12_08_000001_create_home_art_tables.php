<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('slug')->unique();
            $table->string('icon')->default('Building2');
            $table->string('category')->default('design');
            $table->string('title_bn');
            $table->string('title_en');
            $table->text('short_description_bn');
            $table->text('short_description_en');
            $table->text('full_description_bn')->nullable();
            $table->text('full_description_en')->nullable();
            $table->json('deliverables_bn')->nullable();
            $table->json('deliverables_en')->nullable();
            $table->string('estimated_timeline_bn')->nullable();
            $table->string('estimated_timeline_en')->nullable();
            $table->boolean('featured')->default(false);
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('projects', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('slug')->unique();
            $table->string('category')->default('residential');
            $table->string('category_label_bn');
            $table->string('category_label_en');
            $table->string('title_bn');
            $table->string('title_en');
            $table->string('location_bn');
            $table->string('location_en');
            $table->string('district')->default('Noakhali');
            $table->string('area_sqft')->nullable();
            $table->string('floors_bn')->nullable();
            $table->string('floors_en')->nullable();
            $table->string('status')->default('completed');
            $table->string('year')->default('2026');
            $table->string('image');
            $table->json('gallery')->nullable();
            $table->text('summary_bn');
            $table->text('summary_en');
            $table->json('highlights_bn')->nullable();
            $table->json('highlights_en')->nullable();
            $table->boolean('featured')->default(true);
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('faqs', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('category')->default('general');
            $table->text('question_bn');
            $table->text('question_en');
            $table->text('answer_bn');
            $table->text('answer_en');
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('leads', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name');
            $table->string('phone');
            $table->string('email')->nullable();
            $table->string('location');
            $table->string('service_requested');
            $table->string('land_size')->nullable();
            $table->string('floors')->nullable();
            $table->text('message')->nullable();
            $table->string('locale', 8)->default('bn');
            $table->string('source')->default('website');
            $table->string('status')->default('new');
            $table->string('utm_source')->nullable();
            $table->string('utm_medium')->nullable();
            $table->string('utm_campaign')->nullable();
            $table->string('fbp')->nullable();
            $table->string('fbc')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->timestamps();
        });

        Schema::create('site_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->json('value');
            $table->timestamps();
        });

        Schema::create('tracking_events', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('event_name');
            $table->string('event_id')->nullable()->index();
            $table->string('source_url')->nullable();
            $table->string('locale', 8)->default('bn');
            $table->json('custom_data')->nullable();
            $table->boolean('capi_forwarded')->default(false);
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tracking_events');
        Schema::dropIfExists('site_settings');
        Schema::dropIfExists('leads');
        Schema::dropIfExists('faqs');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('services');
    }
};
