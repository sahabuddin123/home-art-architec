<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AdminAuditLog;
use App\Models\Article;
use App\Models\DesignPackage;
use App\Models\Faq;
use App\Models\Lead;
use App\Models\MediaAsset;
use App\Models\Project;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Testimonial;
use App\Models\TrackingEvent;
use App\Models\User;
use App\Services\CmsCacheService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

class AdminController extends Controller
{
    private const MAX_FAILED_ATTEMPTS = 5;
    private const LOCKOUT_MINUTES = 15;

    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email', 'max:150'],
            'password' => ['required', 'string', 'max:200'],
        ]);

        $user = User::query()->where('email', strtolower(trim($validated['email'])))->first();

        if ($user && $user->locked_until && $user->locked_until->isFuture()) {
            $secondsLeft = now()->diffInSeconds($user->locked_until);
            CmsCacheService::recordAudit($request, 'auth.login_blocked_lockout', 'user', (string) $user->id, [
                'email' => $user->email,
                'seconds_remaining' => $secondsLeft,
            ]);

            return response()->json([
                'status' => 'error',
                'message' => "Account temporarily locked due to repeated failed attempts. Try again in " . ceil($secondsLeft / 60) . " minutes.",
            ], 423);
        }

        if (! $user || ! Hash::check($validated['password'], $user->password)) {
            if ($user) {
                $attempts = $user->failed_login_attempts + 1;
                $lockedUntil = $attempts >= self::MAX_FAILED_ATTEMPTS
                    ? now()->addMinutes(self::LOCKOUT_MINUTES)
                    : null;

                $user->update([
                    'failed_login_attempts' => $attempts,
                    'locked_until' => $lockedUntil,
                ]);
            }

            CmsCacheService::recordAudit($request, 'auth.login_failed', 'user', $user ? (string) $user->id : null, [
                'email' => $validated['email'],
            ]);

            return response()->json([
                'status' => 'error',
                'message' => 'Invalid email or password.',
            ], 401);
        }

        $user->update([
            'failed_login_attempts' => 0,
            'locked_until' => null,
            'last_login_at' => now(),
            'last_login_ip' => $request->ip(),
        ]);

        $token = $user->createToken(
            'home-art-admin-' . substr((string) $request->ip(), 0, 20),
            ['admin:*'],
            now()->addHours(12)
        )->plainTextToken;

        CmsCacheService::recordAudit($request, 'auth.login_success', 'user', (string) $user->id, [
            'email' => $user->email,
        ]);

        return response()->json([
            'status' => 'ok',
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'last_login_at' => $user->last_login_at?->toIso8601String(),
                'last_login_ip' => $user->last_login_ip,
            ],
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        CmsCacheService::recordAudit($request, 'auth.logout', 'user', (string) $request->user()?->id);
        $request->user()?->currentAccessToken()?->delete();

        return response()->json(['status' => 'ok']);
    }

    public function revokeAllSessions(Request $request): JsonResponse
    {
        $user = $request->user();
        $currentId = $user?->currentAccessToken()?->id;
        if ($user) {
            $user->tokens()->where('id', '!=', $currentId)->delete();
            CmsCacheService::recordAudit($request, 'security.revoked_other_sessions', 'user', (string) $user->id);
        }

        return response()->json(['status' => 'ok']);
    }

    public function updatePassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'current_password' => ['required', 'string'],
            'new_password' => ['required', 'string', Password::min(8)->mixedCase()->numbers()],
            'name' => ['nullable', 'string', 'max:120'],
            'email' => ['nullable', 'email', 'max:150'],
        ]);

        $user = $request->user();
        if (! $user || ! Hash::check($validated['current_password'], $user->password)) {
            return response()->json(['status' => 'error', 'message' => 'Current password is incorrect.'], 422);
        }

        $updates = [
            'password' => Hash::make($validated['new_password']),
        ];
        if (! empty($validated['name'])) {
            $updates['name'] = strip_tags($validated['name']);
        }
        if (! empty($validated['email'])) {
            $updates['email'] = strtolower(trim($validated['email']));
        }

        $user->update($updates);
        CmsCacheService::recordAudit($request, 'security.credentials_updated', 'user', (string) $user->id);

        return response()->json(['status' => 'ok', 'message' => 'Admin credentials updated successfully.']);
    }

    public function dashboard(Request $request): JsonResponse
    {
        $settingsMap = SiteSetting::query()->pluck('value', 'key')->toArray();
        $tracking = $settingsMap['tracking'] ?? [];

        $services = Service::query()->orderBy('sort_order')->get()->map(function (Service $s) {
            return array_merge($s->toFrontendArray(), [
                'is_active' => $s->is_active,
                'sort_order' => $s->sort_order,
            ]);
        });

        $projects = Project::query()->orderBy('sort_order')->get()->map(function (Project $p) {
            return array_merge($p->toFrontendArray(), [
                'is_active' => $p->is_active,
                'sort_order' => $p->sort_order,
            ]);
        });

        $packages = DesignPackage::query()->orderBy('sort_order')->get()->map(function (DesignPackage $d) {
            return array_merge($d->toFrontendArray(), [
                'is_active' => $d->is_active,
                'sort_order' => $d->sort_order,
            ]);
        });

        $articles = Article::query()->orderBy('sort_order')->get()->map(function (Article $a) {
            return array_merge($a->toFrontendArray(), [
                'is_active' => $a->is_active,
                'sort_order' => $a->sort_order,
            ]);
        });

        $faqs = Faq::query()->orderBy('sort_order')->get()->map(function (Faq $f) {
            return array_merge($f->toFrontendArray(), [
                'is_active' => $f->is_active,
                'sort_order' => $f->sort_order,
            ]);
        });

        $testimonials = Testimonial::query()->orderBy('sort_order')->get()->map(function (Testimonial $t) {
            return array_merge($t->toFrontendArray(), [
                'is_active' => $t->is_active,
                'sort_order' => $t->sort_order,
            ]);
        });

        $media = MediaAsset::query()->latest()->limit(60)->get();
        $auditLogs = AdminAuditLog::query()->latest()->limit(40)->get();
        $recentLeads = Lead::query()->latest()->limit(100)->get();

        $eventBreakdown = TrackingEvent::query()
            ->selectRaw('event_name, COUNT(*) as count')
            ->groupBy('event_name')
            ->pluck('count', 'event_name');

        $leadsByStatus = Lead::query()
            ->selectRaw('status, COUNT(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status');

        // Build 7-day & 30-day daily analytics series (DB-agnostic for PostgreSQL 18 & SQLite tests)
        $leadDates = Lead::query()
            ->where('created_at', '>=', now()->subDays(29)->startOfDay())
            ->pluck('created_at')
            ->countBy(fn ($dt) => \Illuminate\Support\Carbon::parse($dt)->format('Y-m-d'));

        $eventDates = TrackingEvent::query()
            ->where('created_at', '>=', now()->subDays(29)->startOfDay())
            ->pluck('created_at')
            ->countBy(fn ($dt) => \Illuminate\Support\Carbon::parse($dt)->format('Y-m-d'));

        $chart7d = [];
        for ($i = 6; $i >= 0; $i--) {
            $day = now()->subDays($i);
            $key = $day->format('Y-m-d');
            $chart7d[] = [
                'date' => $key,
                'label' => $day->format('M d'),
                'leads' => (int) ($leadDates[$key] ?? 0),
                'events' => (int) ($eventDates[$key] ?? 0),
            ];
        }

        $chart30d = [];
        for ($i = 29; $i >= 0; $i -= 4) {
            $day = now()->subDays($i);
            $windowLeads = 0;
            $windowEvents = 0;
            for ($w = 0; $w < 4 && ($i - $w) >= 0; $w++) {
                $k = now()->subDays($i - $w)->format('Y-m-d');
                $windowLeads += (int) ($leadDates[$k] ?? 0);
                $windowEvents += (int) ($eventDates[$k] ?? 0);
            }
            $chart30d[] = [
                'date' => $day->format('Y-m-d'),
                'label' => $day->format('M d'),
                'leads' => $windowLeads,
                'events' => $windowEvents,
            ];
        }

        $user = $request->user();
        $activeSessions = $user ? $user->tokens()->count() : 1;

        return response()->json([
            'status' => 'ok',
            'system' => CmsCacheService::systemDiagnostics(),
            'admin_user' => [
                'name' => $user?->name,
                'email' => $user?->email,
                'role' => $user?->role,
                'last_login_at' => $user?->last_login_at?->toIso8601String(),
                'last_login_ip' => $user?->last_login_ip,
                'active_sessions' => $activeSessions,
            ],
            'metrics' => [
                'total_leads' => Lead::query()->count(),
                'new_leads' => Lead::query()->where('status', 'new')->count(),
                'leads_by_status' => $leadsByStatus,
                'total_projects' => Project::query()->count(),
                'total_services' => Service::query()->count(),
                'total_packages' => DesignPackage::query()->count(),
                'total_articles' => Article::query()->count(),
                'total_testimonials' => Testimonial::query()->count(),
                'total_faqs' => Faq::query()->count(),
                'total_media' => MediaAsset::query()->count(),
                'total_events' => TrackingEvent::query()->count(),
                'event_breakdown' => $eventBreakdown,
                'chart_7d' => $chart7d,
                'chart_30d' => $chart30d,
            ],
            'settings' => $settingsMap['general'] ?? [],
            'ui_content' => $settingsMap['ui_content'] ?? [],
            'workflow' => $settingsMap['workflow'] ?? [],
            'calculator_rates' => $settingsMap['calculator_rates'] ?? [],
            'tracking' => [
                'gtmId' => $tracking['gtmId'] ?? '',
                'ga4Id' => $tracking['ga4Id'] ?? '',
                'fbPixelId' => $tracking['fbPixelId'] ?? '',
                'googleSiteVerification' => $tracking['googleSiteVerification'] ?? '',
                'capiEnabled' => (bool) ($tracking['capiEnabled'] ?? true),
                'hasMetaToken' => ! empty($tracking['metaCapiToken']),
            ],
            'leads' => $recentLeads,
            'services' => $services,
            'projects' => $projects,
            'packages' => $packages,
            'articles' => $articles,
            'testimonials' => $testimonials,
            'faqs' => $faqs,
            'media' => $media,
            'audit_logs' => $auditLogs,
        ]);
    }

    public function flushCache(Request $request): JsonResponse
    {
        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, 'cache.redis_flushed', 'system');

        return response()->json([
            'status' => 'ok',
            'system' => CmsCacheService::systemDiagnostics(),
        ]);
    }

    // =========================================================
    // GLOBAL SITE SETTINGS, HERO/UI CONTENT, WORKFLOW & BOQ RATES
    // =========================================================
    public function updateSiteSettings(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'section' => ['required', 'string', 'in:general,ui_content,workflow,calculator_rates'],
            'payload' => ['required', 'array'],
        ]);

        SiteSetting::query()->updateOrCreate(
            ['key' => $validated['section']],
            ['value' => $validated['payload']]
        );

        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, 'settings.updated', 'site_settings', $validated['section']);

        return response()->json(['status' => 'ok']);
    }

    public function updateTracking(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'gtmId' => ['nullable', 'string', 'max:60'],
            'ga4Id' => ['nullable', 'string', 'max:60'],
            'fbPixelId' => ['nullable', 'string', 'max:60'],
            'googleSiteVerification' => ['nullable', 'string', 'max:250'],
            'metaCapiToken' => ['nullable', 'string', 'max:500'],
            'capiEnabled' => ['nullable', 'boolean'],
        ]);

        $existing = SiteSetting::query()->where('key', 'tracking')->value('value') ?? [];

        $rawVerification = array_key_exists('googleSiteVerification', $validated)
            ? (string) ($validated['googleSiteVerification'] ?? '')
            : (string) ($existing['googleSiteVerification'] ?? '');
        if (preg_match('/content=["\']([^"\']+)["\']/i', $rawVerification, $matches)) {
            $cleanVerification = trim($matches[1]);
        } else {
            $cleanVerification = trim(strip_tags($rawVerification));
        }

        $merged = [
            'gtmId' => trim(strip_tags((string) ($validated['gtmId'] ?? $existing['gtmId'] ?? ''))),
            'ga4Id' => trim(strip_tags((string) ($validated['ga4Id'] ?? $existing['ga4Id'] ?? ''))),
            'fbPixelId' => trim(strip_tags((string) ($validated['fbPixelId'] ?? $existing['fbPixelId'] ?? ''))),
            'googleSiteVerification' => $cleanVerification,
            'capiEnabled' => (bool) ($validated['capiEnabled'] ?? $existing['capiEnabled'] ?? true),
            'metaCapiToken' => ! empty($validated['metaCapiToken'])
                ? trim($validated['metaCapiToken'])
                : ($existing['metaCapiToken'] ?? null),
        ];

        SiteSetting::query()->updateOrCreate(['key' => 'tracking'], ['value' => $merged]);

        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, 'tracking.updated', 'site_settings', 'tracking');

        return response()->json(['status' => 'ok']);
    }

    // =========================================================
    // LEADS CRM
    // =========================================================
    public function updateLeadStatus(Request $request, string $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'string', 'in:new,contacted,site_visit,converted,archived'],
        ]);

        $lead = Lead::query()->find($id);
        if (! $lead) {
            return response()->json(['status' => 'error', 'message' => 'Lead not found'], 404);
        }

        $lead->update(['status' => $validated['status']]);
        CmsCacheService::recordAudit($request, 'lead.status_updated', 'lead', $id, ['status' => $validated['status']]);

        return response()->json(['status' => 'ok', 'lead' => $lead]);
    }

    public function deleteLead(Request $request, string $id): JsonResponse
    {
        Lead::query()->where('id', $id)->delete();
        CmsCacheService::recordAudit($request, 'lead.deleted', 'lead', $id);

        return response()->json(['status' => 'ok']);
    }

    // =========================================================
    // SERVICES CRUD (All 14+ Engineering Services)
    // =========================================================
    public function saveService(Request $request, ?string $id = null): JsonResponse
    {
        $validated = $request->validate([
            'title_bn' => ['required', 'string', 'max:200'],
            'title_en' => ['required', 'string', 'max:200'],
            'icon' => ['nullable', 'string', 'max:50'],
            'image' => ['nullable', 'string', 'max:500'],
            'category' => ['required', 'string', 'in:design,engineering,testing,approval'],
            'short_description_bn' => ['required', 'string', 'max:1000'],
            'short_description_en' => ['required', 'string', 'max:1000'],
            'full_description_bn' => ['nullable', 'string', 'max:5000'],
            'full_description_en' => ['nullable', 'string', 'max:5000'],
            'deliverables_bn' => ['nullable', 'array'],
            'deliverables_en' => ['nullable', 'array'],
            'process_steps_bn' => ['nullable', 'array'],
            'process_steps_en' => ['nullable', 'array'],
            'required_docs_bn' => ['nullable', 'array'],
            'required_docs_en' => ['nullable', 'array'],
            'estimated_timeline_bn' => ['nullable', 'string', 'max:120'],
            'estimated_timeline_en' => ['nullable', 'string', 'max:120'],
            'starting_rate_bn' => ['nullable', 'string', 'max:150'],
            'starting_rate_en' => ['nullable', 'string', 'max:150'],
            'featured' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $cleanArr = fn (?array $arr) => array_values(array_filter(array_map(fn ($v) => trim(strip_tags((string) $v)), $arr ?? [])));

        $attrs = [
            'icon' => strip_tags($validated['icon'] ?? 'Building2'),
            'image' => ! empty($validated['image']) ? strip_tags($validated['image']) : '/images/projects/proj-duplex-1.jpg',
            'category' => $validated['category'],
            'title_bn' => strip_tags($validated['title_bn']),
            'title_en' => strip_tags($validated['title_en']),
            'short_description_bn' => strip_tags($validated['short_description_bn']),
            'short_description_en' => strip_tags($validated['short_description_en']),
            'full_description_bn' => strip_tags($validated['full_description_bn'] ?? $validated['short_description_bn']),
            'full_description_en' => strip_tags($validated['full_description_en'] ?? $validated['short_description_en']),
            'deliverables_bn' => $cleanArr($validated['deliverables_bn'] ?? null),
            'deliverables_en' => $cleanArr($validated['deliverables_en'] ?? null),
            'process_steps_bn' => $cleanArr($validated['process_steps_bn'] ?? null),
            'process_steps_en' => $cleanArr($validated['process_steps_en'] ?? null),
            'required_docs_bn' => $cleanArr($validated['required_docs_bn'] ?? null),
            'required_docs_en' => $cleanArr($validated['required_docs_en'] ?? null),
            'estimated_timeline_bn' => strip_tags($validated['estimated_timeline_bn'] ?? ''),
            'estimated_timeline_en' => strip_tags($validated['estimated_timeline_en'] ?? ''),
            'starting_rate_bn' => strip_tags($validated['starting_rate_bn'] ?? ''),
            'starting_rate_en' => strip_tags($validated['starting_rate_en'] ?? ''),
            'featured' => (bool) ($validated['featured'] ?? false),
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ];

        if ($id) {
            $service = Service::query()->findOrFail($id);
            if (isset($validated['sort_order'])) {
                $attrs['sort_order'] = $validated['sort_order'];
            }
            $service->update($attrs);
            $action = 'service.updated';
        } else {
            $attrs['slug'] = Str::slug($validated['title_en']) . '-' . Str::lower(Str::random(3));
            $attrs['sort_order'] = $validated['sort_order'] ?? (Service::query()->count() + 1);
            $service = Service::query()->create($attrs);
            $action = 'service.created';
        }

        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, $action, 'service', $service->id, ['title' => $service->title_en]);

        return response()->json(['status' => 'ok', 'service' => $service->toFrontendArray()]);
    }

    public function deleteService(Request $request, string $id): JsonResponse
    {
        Service::query()->where('id', $id)->delete();
        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, 'service.deleted', 'service', $id);

        return response()->json(['status' => 'ok']);
    }

    // =========================================================
    // PROJECTS CRUD
    // =========================================================
    public function saveProject(Request $request, ?string $id = null): JsonResponse
    {
        $validated = $request->validate([
            'title_bn' => ['required', 'string', 'max:200'],
            'title_en' => ['required', 'string', 'max:200'],
            'client_bn' => ['nullable', 'string', 'max:180'],
            'client_en' => ['nullable', 'string', 'max:180'],
            'category' => ['required', 'string', 'in:duplex,residential,commercial,supervision,geotechnical'],
            'location_bn' => ['required', 'string', 'max:180'],
            'location_en' => ['required', 'string', 'max:180'],
            'district' => ['nullable', 'string', 'max:80'],
            'area_sqft' => ['nullable', 'string', 'max:80'],
            'floors_bn' => ['nullable', 'string', 'max:80'],
            'floors_en' => ['nullable', 'string', 'max:80'],
            'foundation_bn' => ['nullable', 'string', 'max:160'],
            'foundation_en' => ['nullable', 'string', 'max:160'],
            'structural_system_bn' => ['nullable', 'string', 'max:160'],
            'structural_system_en' => ['nullable', 'string', 'max:160'],
            'status' => ['nullable', 'string', 'in:completed,ongoing'],
            'year' => ['nullable', 'string', 'max:12'],
            'image' => ['required', 'string', 'max:500'],
            'gallery' => ['nullable', 'array'],
            'summary_bn' => ['required', 'string', 'max:3000'],
            'summary_en' => ['required', 'string', 'max:3000'],
            'challenge_bn' => ['nullable', 'string', 'max:3000'],
            'challenge_en' => ['nullable', 'string', 'max:3000'],
            'solution_bn' => ['nullable', 'string', 'max:3000'],
            'solution_en' => ['nullable', 'string', 'max:3000'],
            'highlights_bn' => ['nullable', 'array'],
            'highlights_en' => ['nullable', 'array'],
            'featured' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $labels = [
            'duplex' => ['bn' => 'ডুপ্লেক্স ও আবাসিক', 'en' => 'Duplex & Residence'],
            'residential' => ['bn' => 'আবাসিক ভবন', 'en' => 'Residential Apartment'],
            'commercial' => ['bn' => 'বাণিজ্যিক ভবন', 'en' => 'Commercial Complex'],
            'supervision' => ['bn' => 'বাণিজ্যিক সুপারভিশন', 'en' => 'Engineering Supervision'],
            'geotechnical' => ['bn' => 'সয়েল টেস্ট ও সার্ভে', 'en' => 'Soil Test & Geotechnical'],
        ];

        $cat = $validated['category'];
        $cleanArr = fn (?array $arr) => array_values(array_filter(array_map(fn ($v) => trim(strip_tags((string) $v)), $arr ?? [])));

        $attrs = [
            'category' => $cat,
            'category_label_bn' => $labels[$cat]['bn'],
            'category_label_en' => $labels[$cat]['en'],
            'title_bn' => strip_tags($validated['title_bn']),
            'title_en' => strip_tags($validated['title_en']),
            'client_bn' => strip_tags($validated['client_bn'] ?? ''),
            'client_en' => strip_tags($validated['client_en'] ?? ''),
            'location_bn' => strip_tags($validated['location_bn']),
            'location_en' => strip_tags($validated['location_en']),
            'district' => strip_tags($validated['district'] ?? 'Noakhali'),
            'area_sqft' => strip_tags($validated['area_sqft'] ?? ''),
            'floors_bn' => strip_tags($validated['floors_bn'] ?? ''),
            'floors_en' => strip_tags($validated['floors_en'] ?? ''),
            'foundation_bn' => strip_tags($validated['foundation_bn'] ?? ''),
            'foundation_en' => strip_tags($validated['foundation_en'] ?? ''),
            'structural_system_bn' => strip_tags($validated['structural_system_bn'] ?? ''),
            'structural_system_en' => strip_tags($validated['structural_system_en'] ?? ''),
            'status' => $validated['status'] ?? 'completed',
            'year' => strip_tags($validated['year'] ?? date('Y')),
            'image' => strip_tags($validated['image']),
            'gallery' => ! empty($validated['gallery']) ? $cleanArr($validated['gallery']) : [strip_tags($validated['image'])],
            'summary_bn' => strip_tags($validated['summary_bn']),
            'summary_en' => strip_tags($validated['summary_en']),
            'challenge_bn' => strip_tags($validated['challenge_bn'] ?? ''),
            'challenge_en' => strip_tags($validated['challenge_en'] ?? ''),
            'solution_bn' => strip_tags($validated['solution_bn'] ?? ''),
            'solution_en' => strip_tags($validated['solution_en'] ?? ''),
            'highlights_bn' => ! empty($validated['highlights_bn'])
                ? $cleanArr($validated['highlights_bn'])
                : ['BNBC কোড অনুযায়ী নিরাপদ ডিজাইন', 'পৌরসভা অনুমোদন উপযোগী ড্রয়িং'],
            'highlights_en' => ! empty($validated['highlights_en'])
                ? $cleanArr($validated['highlights_en'])
                : ['BNBC compliant structural safety', 'Municipality approval-ready blueprints'],
            'featured' => (bool) ($validated['featured'] ?? true),
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ];

        if ($id) {
            $project = Project::query()->findOrFail($id);
            if (isset($validated['sort_order'])) {
                $attrs['sort_order'] = $validated['sort_order'];
            }
            $project->update($attrs);
            $action = 'project.updated';
        } else {
            $attrs['slug'] = Str::slug($validated['title_en']) . '-' . Str::lower(Str::random(4));
            $attrs['sort_order'] = $validated['sort_order'] ?? (Project::query()->count() + 1);
            $project = Project::query()->create($attrs);
            $action = 'project.created';
        }

        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, $action, 'project', $project->id, ['title' => $project->title_en]);

        return response()->json(['status' => 'ok', 'project' => $project->toFrontendArray()]);
    }

    public function deleteProject(Request $request, string $id): JsonResponse
    {
        Project::query()->where('id', $id)->delete();
        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, 'project.deleted', 'project', $id);

        return response()->json(['status' => 'ok']);
    }

    // =========================================================
    // DESIGN PACKAGES CRUD
    // =========================================================
    public function savePackage(Request $request, ?string $id = null): JsonResponse
    {
        $validated = $request->validate([
            'badge_bn' => ['nullable', 'string', 'max:80'],
            'badge_en' => ['nullable', 'string', 'max:80'],
            'name_bn' => ['required', 'string', 'max:180'],
            'name_en' => ['required', 'string', 'max:180'],
            'ideal_for_bn' => ['required', 'string', 'max:400'],
            'ideal_for_en' => ['required', 'string', 'max:400'],
            'rate_label_bn' => ['required', 'string', 'max:100'],
            'rate_label_en' => ['required', 'string', 'max:100'],
            'unit_bn' => ['required', 'string', 'max:120'],
            'unit_en' => ['required', 'string', 'max:120'],
            'features_bn' => ['required', 'array'],
            'features_en' => ['required', 'array'],
            'highlighted' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $cleanArr = fn (array $arr) => array_values(array_filter(array_map(fn ($v) => trim(strip_tags((string) $v)), $arr)));

        $attrs = [
            'badge_bn' => strip_tags($validated['badge_bn'] ?? ''),
            'badge_en' => strip_tags($validated['badge_en'] ?? ''),
            'name_bn' => strip_tags($validated['name_bn']),
            'name_en' => strip_tags($validated['name_en']),
            'ideal_for_bn' => strip_tags($validated['ideal_for_bn']),
            'ideal_for_en' => strip_tags($validated['ideal_for_en']),
            'rate_label_bn' => strip_tags($validated['rate_label_bn']),
            'rate_label_en' => strip_tags($validated['rate_label_en']),
            'unit_bn' => strip_tags($validated['unit_bn']),
            'unit_en' => strip_tags($validated['unit_en']),
            'features_bn' => $cleanArr($validated['features_bn']),
            'features_en' => $cleanArr($validated['features_en']),
            'highlighted' => (bool) ($validated['highlighted'] ?? false),
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ];

        if ($id) {
            $pkg = DesignPackage::query()->findOrFail($id);
            if (isset($validated['sort_order'])) {
                $attrs['sort_order'] = $validated['sort_order'];
            }
            $pkg->update($attrs);
            $action = 'package.updated';
        } else {
            $attrs['slug'] = Str::slug($validated['name_en']) . '-' . Str::lower(Str::random(3));
            $attrs['sort_order'] = $validated['sort_order'] ?? (DesignPackage::query()->count() + 1);
            $pkg = DesignPackage::query()->create($attrs);
            $action = 'package.created';
        }

        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, $action, 'design_package', $pkg->id);

        return response()->json(['status' => 'ok', 'package' => $pkg->toFrontendArray()]);
    }

    public function deletePackage(Request $request, string $id): JsonResponse
    {
        DesignPackage::query()->where('id', $id)->delete();
        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, 'package.deleted', 'design_package', $id);

        return response()->json(['status' => 'ok']);
    }

    // =========================================================
    // ARTICLES / INSIGHTS CRUD
    // =========================================================
    public function saveArticle(Request $request, ?string $id = null): JsonResponse
    {
        $validated = $request->validate([
            'title_bn' => ['required', 'string', 'max:240'],
            'title_en' => ['required', 'string', 'max:240'],
            'category' => ['required', 'string', 'in:engineering,approval,soil,cost,nrb'],
            'excerpt_bn' => ['required', 'string', 'max:1000'],
            'excerpt_en' => ['required', 'string', 'max:1000'],
            'sections_bn' => ['nullable', 'array'],
            'sections_en' => ['nullable', 'array'],
            'body_bn' => ['nullable', 'string', 'max:20000'],
            'body_en' => ['nullable', 'string', 'max:20000'],
            'key_takeaways_bn' => ['nullable', 'array'],
            'key_takeaways_en' => ['nullable', 'array'],
            'image' => ['nullable', 'string', 'max:500'],
            'read_time_bn' => ['nullable', 'string', 'max:60'],
            'read_time_en' => ['nullable', 'string', 'max:60'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $labels = [
            'engineering' => ['bn' => 'স্ট্রাকচারাল ইঞ্জিনিয়ারিং', 'en' => 'Structural Engineering'],
            'approval' => ['bn' => 'প্ল্যান অনুমোদন গাইড', 'en' => 'Plan Approval Guide'],
            'soil' => ['bn' => 'সয়েল টেস্ট ও ফাউন্ডেশন', 'en' => 'Soil Test & Foundation'],
            'cost' => ['bn' => 'নির্মাণ বাজেট ও লোন', 'en' => 'Budget & Home Loan'],
            'nrb' => ['bn' => 'প্রবাসী বাড়ি নির্মাণ', 'en' => 'NRB Home Building'],
        ];

        $cat = $validated['category'];

        $sectionsBn = ! empty($validated['sections_bn'])
            ? $validated['sections_bn']
            : [['heading' => strip_tags($validated['title_bn']), 'body' => strip_tags($validated['body_bn'] ?? $validated['excerpt_bn'])]];

        $sectionsEn = ! empty($validated['sections_en'])
            ? $validated['sections_en']
            : [['heading' => strip_tags($validated['title_en']), 'body' => strip_tags($validated['body_en'] ?? $validated['excerpt_en'])]];

        $attrs = [
            'category' => $cat,
            'category_label_bn' => $labels[$cat]['bn'],
            'category_label_en' => $labels[$cat]['en'],
            'title_bn' => strip_tags($validated['title_bn']),
            'title_en' => strip_tags($validated['title_en']),
            'excerpt_bn' => strip_tags($validated['excerpt_bn']),
            'excerpt_en' => strip_tags($validated['excerpt_en']),
            'sections_bn' => $sectionsBn,
            'sections_en' => $sectionsEn,
            'key_takeaways_bn' => $validated['key_takeaways_bn'] ?? ['ইঞ্জিঃ রেজাউল হক (IDEB #57239) কর্তৃক যাচাইকৃত প্রকৌশল পরামর্শ'],
            'key_takeaways_en' => $validated['key_takeaways_en'] ?? ['Verified engineering guidance by Engr. Rezaul Hoque (IDEB #57239)'],
            'image' => strip_tags($validated['image'] ?: '/images/projects/proj-duplex-1.jpg'),
            'read_time_bn' => strip_tags($validated['read_time_bn'] ?? '৫ মিনিট পড়া'),
            'read_time_en' => strip_tags($validated['read_time_en'] ?? '5 min read'),
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ];

        if ($id) {
            $article = Article::query()->findOrFail($id);
            $article->update($attrs);
            $action = 'article.updated';
        } else {
            $attrs['slug'] = Str::slug($validated['title_en']) . '-' . Str::lower(Str::random(4));
            $attrs['published_date'] = date('Y-m-d');
            $attrs['sort_order'] = Article::query()->count() + 1;
            $article = Article::query()->create($attrs);
            $action = 'article.created';
        }

        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, $action, 'article', $article->id, ['title' => $article->title_en]);

        return response()->json(['status' => 'ok', 'article' => $article->toFrontendArray()]);
    }

    public function deleteArticle(Request $request, string $id): JsonResponse
    {
        Article::query()->where('id', $id)->delete();
        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, 'article.deleted', 'article', $id);

        return response()->json(['status' => 'ok']);
    }

    // =========================================================
    // TESTIMONIALS CRUD
    // =========================================================
    public function saveTestimonial(Request $request, ?string $id = null): JsonResponse
    {
        $validated = $request->validate([
            'client_name_bn' => ['required', 'string', 'max:150'],
            'client_name_en' => ['required', 'string', 'max:150'],
            'role_bn' => ['required', 'string', 'max:150'],
            'role_en' => ['required', 'string', 'max:150'],
            'location_bn' => ['required', 'string', 'max:150'],
            'location_en' => ['required', 'string', 'max:150'],
            'project_type_bn' => ['required', 'string', 'max:200'],
            'project_type_en' => ['required', 'string', 'max:200'],
            'quote_bn' => ['required', 'string', 'max:2000'],
            'quote_en' => ['required', 'string', 'max:2000'],
            'rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'is_nrb' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $attrs = [
            'client_name_bn' => strip_tags($validated['client_name_bn']),
            'client_name_en' => strip_tags($validated['client_name_en']),
            'role_bn' => strip_tags($validated['role_bn']),
            'role_en' => strip_tags($validated['role_en']),
            'location_bn' => strip_tags($validated['location_bn']),
            'location_en' => strip_tags($validated['location_en']),
            'project_type_bn' => strip_tags($validated['project_type_bn']),
            'project_type_en' => strip_tags($validated['project_type_en']),
            'quote_bn' => strip_tags($validated['quote_bn']),
            'quote_en' => strip_tags($validated['quote_en']),
            'rating' => (int) ($validated['rating'] ?? 5),
            'is_nrb' => (bool) ($validated['is_nrb'] ?? false),
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ];

        if ($id) {
            $tm = Testimonial::query()->findOrFail($id);
            $tm->update($attrs);
            $action = 'testimonial.updated';
        } else {
            $attrs['sort_order'] = Testimonial::query()->count() + 1;
            $tm = Testimonial::query()->create($attrs);
            $action = 'testimonial.created';
        }

        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, $action, 'testimonial', $tm->id);

        return response()->json(['status' => 'ok', 'testimonial' => $tm->toFrontendArray()]);
    }

    public function deleteTestimonial(Request $request, string $id): JsonResponse
    {
        Testimonial::query()->where('id', $id)->delete();
        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, 'testimonial.deleted', 'testimonial', $id);

        return response()->json(['status' => 'ok']);
    }

    // =========================================================
    // AEO FAQs CRUD
    // =========================================================
    public function saveFaq(Request $request, ?string $id = null): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['nullable', 'string', 'max:50'],
            'question_bn' => ['required', 'string', 'max:450'],
            'question_en' => ['required', 'string', 'max:450'],
            'answer_bn' => ['required', 'string', 'max:3000'],
            'answer_en' => ['required', 'string', 'max:3000'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $attrs = [
            'category' => strip_tags($validated['category'] ?? 'general'),
            'question_bn' => strip_tags($validated['question_bn']),
            'question_en' => strip_tags($validated['question_en']),
            'answer_bn' => strip_tags($validated['answer_bn']),
            'answer_en' => strip_tags($validated['answer_en']),
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ];

        if ($id) {
            $faq = Faq::query()->findOrFail($id);
            $faq->update($attrs);
            $action = 'faq.updated';
        } else {
            $attrs['sort_order'] = Faq::query()->count() + 1;
            $faq = Faq::query()->create($attrs);
            $action = 'faq.created';
        }

        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, $action, 'faq', $faq->id);

        return response()->json(['status' => 'ok', 'faq' => $faq->toFrontendArray()]);
    }

    public function deleteFaq(Request $request, string $id): JsonResponse
    {
        Faq::query()->where('id', $id)->delete();
        CmsCacheService::flushAllPublicCaches();
        CmsCacheService::recordAudit($request, 'faq.deleted', 'faq', $id);

        return response()->json(['status' => 'ok']);
    }

    // =========================================================
    // SECURE MEDIA UPLOAD (Strict MIME + Magic Byte Check, No SVG XSS)
    // =========================================================
    public function uploadMedia(Request $request): JsonResponse
    {
        $validated = $request->validate([
            // Explicitly disallow SVG to prevent stored XSS per VibeSec guidelines
            'file' => ['required', 'file', 'mimes:jpg,jpeg,png,webp', 'mimetypes:image/jpeg,image/png,image/webp', 'max:6144'],
            'folder' => ['nullable', 'string', 'in:projects,brand,articles,general'],
            'alt_bn' => ['nullable', 'string', 'max:200'],
            'alt_en' => ['nullable', 'string', 'max:200'],
        ]);

        $file = $request->file('file');
        $folder = $validated['folder'] ?? 'projects';

        // Secondary image dimensions/magic-byte verification
        if (@getimagesize($file->getRealPath()) === false) {
            return response()->json(['status' => 'error', 'message' => 'Invalid image binary content.'], 422);
        }

        $safeExt = strtolower($file->guessExtension() ?: 'jpg');
        $fileName = date('Ymd_His') . '_' . Str::lower(Str::random(10)) . '.' . $safeExt;
        $storedPath = $file->storeAs("uploads/{$folder}", $fileName, 'public');
        $publicUrl = rtrim(config('app.url'), '/') . '/storage/' . $storedPath;

        $asset = MediaAsset::query()->create([
            'original_name' => strip_tags($file->getClientOriginalName()),
            'file_path' => $storedPath,
            'public_url' => $publicUrl,
            'mime_type' => (string) $file->getMimeType(),
            'size_bytes' => (int) $file->getSize(),
            'alt_bn' => strip_tags($validated['alt_bn'] ?? ''),
            'alt_en' => strip_tags($validated['alt_en'] ?? ''),
            'folder' => $folder,
            'uploaded_by' => $request->user()?->id,
        ]);

        CmsCacheService::recordAudit($request, 'media.uploaded', 'media_asset', $asset->id, [
            'url' => $publicUrl,
        ]);

        return response()->json(['status' => 'ok', 'asset' => $asset], 201);
    }

    public function deleteMedia(Request $request, string $id): JsonResponse
    {
        $asset = MediaAsset::query()->findOrFail($id);
        if (Storage::disk('public')->exists($asset->file_path)) {
            Storage::disk('public')->delete($asset->file_path);
        }
        $asset->delete();

        CmsCacheService::recordAudit($request, 'media.deleted', 'media_asset', $id);

        return response()->json(['status' => 'ok']);
    }
}
