<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\DesignPackage;
use App\Models\Faq;
use App\Models\Project;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Testimonial;
use App\Services\CmsCacheService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicContentController extends Controller
{
    public function bootstrap(): JsonResponse
    {
        $payload = CmsCacheService::remember(CmsCacheService::KEYS['bootstrap'], function () {
            $settingsMap = SiteSetting::query()->pluck('value', 'key')->toArray();

            $services = Service::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Service $s) => $s->toFrontendArray())
                ->values();

            $projects = Project::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Project $p) => $p->toFrontendArray())
                ->values();

            $faqs = Faq::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Faq $f) => $f->toFrontendArray())
                ->values();

            $articles = Article::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Article $a) => $a->toFrontendArray())
                ->values();

            $testimonials = Testimonial::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Testimonial $t) => $t->toFrontendArray())
                ->values();

            $packages = DesignPackage::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get()
                ->map(fn (DesignPackage $d) => $d->toFrontendArray())
                ->values();

            $trackingRaw = $settingsMap['tracking'] ?? [];

            return [
                'status' => 'ok',
                'cache_generation' => (int) \Illuminate\Support\Facades\Cache::get('cms:v2:version', 1),
                'settings' => $settingsMap['general'] ?? null,
                'ui_content' => $settingsMap['ui_content'] ?? null,
                'workflow' => $settingsMap['workflow'] ?? null,
                'calculator_rates' => $settingsMap['calculator_rates'] ?? null,
                'tracking' => [
                    'gtmId' => $trackingRaw['gtmId'] ?? '',
                    'ga4Id' => $trackingRaw['ga4Id'] ?? '',
                    'fbPixelId' => $trackingRaw['fbPixelId'] ?? '',
                    'googleSiteVerification' => $trackingRaw['googleSiteVerification'] ?? '',
                    'capiEnabled' => (bool) ($trackingRaw['capiEnabled'] ?? true),
                ],
                'services' => $services,
                'projects' => $projects,
                'faqs' => $faqs,
                'articles' => $articles,
                'testimonials' => $testimonials,
                'packages' => $packages,
            ];
        });

        return response()->json($payload);
    }

    public function services(): JsonResponse
    {
        $services = CmsCacheService::remember(CmsCacheService::KEYS['services'], function () {
            return Service::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Service $s) => $s->toFrontendArray())
                ->values();
        });

        return response()->json(['status' => 'ok', 'data' => $services]);
    }

    public function serviceBySlug(string $slug): JsonResponse
    {
        $key = CmsCacheService::versionedKey("service:{$slug}");
        $data = CmsCacheService::remember($key, function () use ($slug) {
            $service = Service::query()->where('slug', $slug)->where('is_active', true)->first();

            return $service?->toFrontendArray();
        });

        if (! $data) {
            return response()->json(['status' => 'error', 'message' => 'Service not found'], 404);
        }

        return response()->json(['status' => 'ok', 'data' => $data]);
    }

    public function projects(Request $request): JsonResponse
    {
        $cat = $request->filled('category') ? $request->string('category')->toString() : 'all';
        $key = CmsCacheService::versionedKey("projects:{$cat}");

        $projects = CmsCacheService::remember($key, function () use ($cat) {
            $query = Project::query()->where('is_active', true);
            if ($cat !== 'all') {
                $query->where('category', $cat);
            }

            return $query->orderBy('sort_order')->get()->map(fn (Project $p) => $p->toFrontendArray())->values();
        });

        return response()->json(['status' => 'ok', 'data' => $projects]);
    }

    public function projectBySlug(string $slug): JsonResponse
    {
        $key = CmsCacheService::versionedKey("project:{$slug}");
        $data = CmsCacheService::remember($key, function () use ($slug) {
            $project = Project::query()->where('slug', $slug)->where('is_active', true)->first();

            return $project?->toFrontendArray();
        });

        if (! $data) {
            return response()->json(['status' => 'error', 'message' => 'Project not found'], 404);
        }

        return response()->json(['status' => 'ok', 'data' => $data]);
    }

    public function articles(): JsonResponse
    {
        $articles = CmsCacheService::remember(CmsCacheService::KEYS['articles'], function () {
            return Article::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Article $a) => $a->toFrontendArray())
                ->values();
        });

        return response()->json(['status' => 'ok', 'data' => $articles]);
    }

    public function articleBySlug(string $slug): JsonResponse
    {
        $key = CmsCacheService::versionedKey("article:{$slug}");
        $data = CmsCacheService::remember($key, function () use ($slug) {
            $article = Article::query()->where('slug', $slug)->where('is_active', true)->first();

            return $article?->toFrontendArray();
        });

        if (! $data) {
            return response()->json(['status' => 'error', 'message' => 'Article not found'], 404);
        }

        return response()->json(['status' => 'ok', 'data' => $data]);
    }

    public function faqs(): JsonResponse
    {
        $faqs = CmsCacheService::remember(CmsCacheService::KEYS['faqs'], function () {
            return Faq::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Faq $f) => $f->toFrontendArray())
                ->values();
        });

        return response()->json(['status' => 'ok', 'data' => $faqs]);
    }
}
