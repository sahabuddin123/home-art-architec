<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('role', 40)->default('super_admin')->after('email');
            $table->string('phone', 32)->nullable()->after('role');
            $table->unsignedSmallInteger('failed_login_attempts')->default(0)->after('password');
            $table->timestamp('locked_until')->nullable()->after('failed_login_attempts');
            $table->timestamp('last_login_at')->nullable()->after('locked_until');
            $table->string('last_login_ip', 45)->nullable()->after('last_login_at');
        });

        Schema::create('media_assets', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('original_name');
            $table->string('file_path');
            $table->string('public_url');
            $table->string('mime_type', 80);
            $table->unsignedBigInteger('size_bytes')->default(0);
            $table->string('alt_bn')->nullable();
            $table->string('alt_en')->nullable();
            $table->string('folder', 60)->default('general')->index();
            $table->unsignedBigInteger('uploaded_by')->nullable()->index();
            $table->timestamps();
        });

        Schema::create('admin_audit_logs', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->unsignedBigInteger('user_id')->nullable()->index();
            $table->string('user_email')->nullable();
            $table->string('action', 120)->index();
            $table->string('entity_type', 80)->nullable()->index();
            $table->string('entity_id', 80)->nullable();
            $table->json('metadata')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->string('user_agent', 500)->nullable();
            $table->timestamps();
        });

        // Postgres best-practice composite indexes for active public queries
        Schema::table('services', function (Blueprint $table) {
            $table->index(['is_active', 'sort_order'], 'idx_services_active_sort');
            $table->index('category', 'idx_services_category');
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->index(['is_active', 'sort_order'], 'idx_projects_active_sort');
            $table->index(['is_active', 'category'], 'idx_projects_active_category');
        });

        Schema::table('articles', function (Blueprint $table) {
            $table->index(['is_active', 'sort_order'], 'idx_articles_active_sort');
        });

        Schema::table('faqs', function (Blueprint $table) {
            $table->index(['is_active', 'sort_order'], 'idx_faqs_active_sort');
        });

        Schema::table('testimonials', function (Blueprint $table) {
            $table->index(['is_active', 'sort_order'], 'idx_testimonials_active_sort');
        });

        Schema::table('design_packages', function (Blueprint $table) {
            $table->index(['is_active', 'sort_order'], 'idx_packages_active_sort');
        });

        Schema::table('leads', function (Blueprint $table) {
            $table->index(['status', 'created_at'], 'idx_leads_status_created');
        });
    }

    public function down(): void
    {
        Schema::table('leads', function (Blueprint $table) {
            $table->dropIndex('idx_leads_status_created');
        });
        Schema::table('design_packages', function (Blueprint $table) {
            $table->dropIndex('idx_packages_active_sort');
        });
        Schema::table('testimonials', function (Blueprint $table) {
            $table->dropIndex('idx_testimonials_active_sort');
        });
        Schema::table('faqs', function (Blueprint $table) {
            $table->dropIndex('idx_faqs_active_sort');
        });
        Schema::table('articles', function (Blueprint $table) {
            $table->dropIndex('idx_articles_active_sort');
        });
        Schema::table('projects', function (Blueprint $table) {
            $table->dropIndex('idx_projects_active_sort');
            $table->dropIndex('idx_projects_active_category');
        });
        Schema::table('services', function (Blueprint $table) {
            $table->dropIndex('idx_services_active_sort');
            $table->dropIndex('idx_services_category');
        });

        Schema::dropIfExists('admin_audit_logs');
        Schema::dropIfExists('media_assets');

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'role',
                'phone',
                'failed_login_attempts',
                'locked_until',
                'last_login_at',
                'last_login_ip',
            ]);
        });
    }
};
