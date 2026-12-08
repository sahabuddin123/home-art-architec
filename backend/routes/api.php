<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\LeadAndTrackingController;
use App\Http\Controllers\Api\PublicContentController;
use App\Services\CmsCacheService;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('/health', fn () => response()->json([
        'status' => 'ok',
        'service' => 'Home Art Architects API',
        'version' => '3.0.0',
        'infrastructure' => CmsCacheService::systemDiagnostics(),
    ]));

    Route::get('/bootstrap', [PublicContentController::class, 'bootstrap']);
    Route::get('/services', [PublicContentController::class, 'services']);
    Route::get('/services/{slug}', [PublicContentController::class, 'serviceBySlug']);
    Route::get('/projects', [PublicContentController::class, 'projects']);
    Route::get('/projects/{slug}', [PublicContentController::class, 'projectBySlug']);
    Route::get('/articles', [PublicContentController::class, 'articles']);
    Route::get('/articles/{slug}', [PublicContentController::class, 'articleBySlug']);
    Route::get('/faqs', [PublicContentController::class, 'faqs']);

    Route::post('/leads', [LeadAndTrackingController::class, 'storeLead'])
        ->middleware('throttle:12,1');

    Route::post('/tracking/event', [LeadAndTrackingController::class, 'trackEvent'])
        ->middleware('throttle:60,1');

    Route::post('/admin/login', [AdminController::class, 'login'])
        ->middleware('throttle:6,1');

    Route::middleware(['auth:sanctum', 'throttle:120,1'])->prefix('admin')->group(function () {
        Route::post('/logout', [AdminController::class, 'logout']);
        Route::post('/security/revoke-sessions', [AdminController::class, 'revokeAllSessions']);
        Route::put('/security/password', [AdminController::class, 'updatePassword']);

        Route::get('/dashboard', [AdminController::class, 'dashboard']);
        Route::post('/cache/flush', [AdminController::class, 'flushCache']);

        // Global Site Settings, Hero/UI Sections, Workflow & BOQ Rates
        Route::put('/settings', [AdminController::class, 'updateSiteSettings']);
        Route::put('/tracking', [AdminController::class, 'updateTracking']);

        // Leads CRM
        Route::patch('/leads/{id}/status', [AdminController::class, 'updateLeadStatus']);
        Route::delete('/leads/{id}', [AdminController::class, 'deleteLead']);

        // Services CRUD
        Route::post('/services', [AdminController::class, 'saveService']);
        Route::put('/services/{id}', [AdminController::class, 'saveService']);
        Route::delete('/services/{id}', [AdminController::class, 'deleteService']);

        // Projects CRUD
        Route::post('/projects', [AdminController::class, 'saveProject']);
        Route::put('/projects/{id}', [AdminController::class, 'saveProject']);
        Route::delete('/projects/{id}', [AdminController::class, 'deleteProject']);

        // Design Packages CRUD
        Route::post('/packages', [AdminController::class, 'savePackage']);
        Route::put('/packages/{id}', [AdminController::class, 'savePackage']);
        Route::delete('/packages/{id}', [AdminController::class, 'deletePackage']);

        // Engineering Articles CRUD
        Route::post('/articles', [AdminController::class, 'saveArticle']);
        Route::put('/articles/{id}', [AdminController::class, 'saveArticle']);
        Route::delete('/articles/{id}', [AdminController::class, 'deleteArticle']);

        // Testimonials CRUD
        Route::post('/testimonials', [AdminController::class, 'saveTestimonial']);
        Route::put('/testimonials/{id}', [AdminController::class, 'saveTestimonial']);
        Route::delete('/testimonials/{id}', [AdminController::class, 'deleteTestimonial']);

        // AEO FAQs CRUD
        Route::post('/faqs', [AdminController::class, 'saveFaq']);
        Route::put('/faqs/{id}', [AdminController::class, 'saveFaq']);
        Route::delete('/faqs/{id}', [AdminController::class, 'deleteFaq']);

        // Secure Media Library
        Route::post('/media', [AdminController::class, 'uploadMedia']);
        Route::delete('/media/{id}', [AdminController::class, 'deleteMedia']);
    });
});
