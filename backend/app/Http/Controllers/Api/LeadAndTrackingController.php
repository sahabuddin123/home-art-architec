<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use App\Models\SiteSetting;
use App\Models\TrackingEvent;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class LeadAndTrackingController extends Controller
{
    public function storeLead(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:32', 'regex:/^[0-9+\-\s()]{7,25}$/'],
            'email' => ['nullable', 'email', 'max:150'],
            'location' => ['required', 'string', 'max:180'],
            'service_requested' => ['required', 'string', 'max:180'],
            'land_size' => ['nullable', 'string', 'max:120'],
            'floors' => ['nullable', 'string', 'max:80'],
            'message' => ['nullable', 'string', 'max:2000'],
            'locale' => ['nullable', 'string', 'in:bn,en'],
            'source' => ['nullable', 'string', 'max:80'],
            'utm_source' => ['nullable', 'string', 'max:120'],
            'utm_medium' => ['nullable', 'string', 'max:120'],
            'utm_campaign' => ['nullable', 'string', 'max:150'],
            'fbp' => ['nullable', 'string', 'max:150'],
            'fbc' => ['nullable', 'string', 'max:150'],
            'event_id' => ['nullable', 'string', 'max:100'],
            'source_url' => ['nullable', 'string', 'max:500'],
            'website_hp' => ['nullable', 'string', 'max:200'],
        ]);

        // Honeypot anti-bot trap: silently accept and discard automated spam bots
        if (! empty($validated['website_hp'])) {
            return response()->json(['status' => 'ok', 'lead_id' => 'filtered'], 201);
        }

        $cleanText = static fn (?string $val): ?string => $val !== null ? trim(strip_tags($val)) : null;

        $lead = Lead::query()->create([
            'name' => $cleanText($validated['name']),
            'phone' => $cleanText($validated['phone']),
            'email' => $cleanText($validated['email'] ?? null),
            'location' => $cleanText($validated['location']),
            'service_requested' => $cleanText($validated['service_requested']),
            'land_size' => $cleanText($validated['land_size'] ?? null),
            'floors' => $cleanText($validated['floors'] ?? null),
            'message' => $cleanText($validated['message'] ?? null),
            'locale' => $validated['locale'] ?? 'bn',
            'source' => $cleanText($validated['source'] ?? 'website'),
            'status' => 'new',
            'utm_source' => $cleanText($validated['utm_source'] ?? null),
            'utm_medium' => $cleanText($validated['utm_medium'] ?? null),
            'utm_campaign' => $cleanText($validated['utm_campaign'] ?? null),
            'fbp' => $cleanText($validated['fbp'] ?? null),
            'fbc' => $cleanText($validated['fbc'] ?? null),
            'ip_address' => $request->ip(),
            'user_agent' => substr((string) $request->userAgent(), 0, 500),
        ]);

        $eventId = $validated['event_id'] ?? ('lead_' . Str::uuid()->toString());
        $forwarded = $this->forwardToMetaCapi(
            eventName: 'Lead',
            eventId: $eventId,
            sourceUrl: $validated['source_url'] ?? config('app.url'),
            request: $request,
            userData: [
                'ph' => [hash('sha256', preg_replace('/\D+/', '', $lead->phone))],
                'em' => $lead->email ? [hash('sha256', strtolower(trim($lead->email)))] : [],
                'fbp' => $lead->fbp,
                'fbc' => $lead->fbc,
            ],
            customData: [
                'content_name' => $lead->service_requested,
                'content_category' => 'Architecture & Engineering Consultation',
                'city' => $lead->location,
                'currency' => 'BDT',
                'value' => 0,
            ]
        );

        TrackingEvent::query()->create([
            'event_name' => 'Lead',
            'event_id' => $eventId,
            'source_url' => $validated['source_url'] ?? null,
            'locale' => $lead->locale,
            'custom_data' => [
                'lead_id' => $lead->id,
                'service' => $lead->service_requested,
                'location' => $lead->location,
            ],
            'capi_forwarded' => $forwarded,
            'ip_address' => $request->ip(),
            'user_agent' => substr((string) $request->userAgent(), 0, 500),
        ]);

        return response()->json([
            'status' => 'ok',
            'lead_id' => $lead->id,
            'event_id' => $eventId,
            'capi_forwarded' => $forwarded,
        ], 201);
    }

    public function trackEvent(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'event_name' => ['required', 'string', 'max:80'],
            'event_id' => ['nullable', 'string', 'max:100'],
            'source_url' => ['nullable', 'string', 'max:500'],
            'locale' => ['nullable', 'string', 'in:bn,en'],
            'fbp' => ['nullable', 'string', 'max:150'],
            'fbc' => ['nullable', 'string', 'max:150'],
            'custom_data' => ['nullable', 'array'],
        ]);

        $eventId = $validated['event_id'] ?? ('evt_' . Str::uuid()->toString());

        $forwarded = $this->forwardToMetaCapi(
            eventName: $validated['event_name'],
            eventId: $eventId,
            sourceUrl: $validated['source_url'] ?? config('app.url'),
            request: $request,
            userData: [
                'fbp' => $validated['fbp'] ?? null,
                'fbc' => $validated['fbc'] ?? null,
            ],
            customData: $validated['custom_data'] ?? []
        );

        TrackingEvent::query()->create([
            'event_name' => strip_tags($validated['event_name']),
            'event_id' => $eventId,
            'source_url' => $validated['source_url'] ?? null,
            'locale' => $validated['locale'] ?? 'bn',
            'custom_data' => $validated['custom_data'] ?? [],
            'capi_forwarded' => $forwarded,
            'ip_address' => $request->ip(),
            'user_agent' => substr((string) $request->userAgent(), 0, 500),
        ]);

        return response()->json([
            'status' => 'ok',
            'event_id' => $eventId,
            'capi_forwarded' => $forwarded,
        ]);
    }

    private function forwardToMetaCapi(
        string $eventName,
        string $eventId,
        string $sourceUrl,
        Request $request,
        array $userData,
        array $customData
    ): bool {
        $trackingSetting = SiteSetting::query()->where('key', 'tracking')->value('value') ?? [];
        $pixelId = env('META_PIXEL_ID', $trackingSetting['fbPixelId'] ?? null);
        $accessToken = env('META_CAPI_ACCESS_TOKEN', $trackingSetting['metaCapiToken'] ?? null);

        if (empty($pixelId) || empty($accessToken)) {
            return false;
        }

        try {
            $payloadUser = array_filter([
                'client_ip_address' => $request->ip(),
                'client_user_agent' => (string) $request->userAgent(),
                'fbp' => $userData['fbp'] ?? null,
                'fbc' => $userData['fbc'] ?? null,
                'ph' => ! empty($userData['ph']) ? $userData['ph'] : null,
                'em' => ! empty($userData['em']) ? $userData['em'] : null,
            ]);

            $response = Http::timeout(4)->post(
                "https://graph.facebook.com/v20.0/{$pixelId}/events",
                [
                    'data' => [
                        [
                            'event_name' => $eventName,
                            'event_time' => time(),
                            'event_id' => $eventId,
                            'action_source' => 'website',
                            'event_source_url' => $sourceUrl,
                            'user_data' => $payloadUser,
                            'custom_data' => $customData,
                        ],
                    ],
                    'access_token' => $accessToken,
                ]
            );

            return $response->successful();
        } catch (\Throwable $e) {
            Log::warning('Meta CAPI forwarding skipped: ' . $e->getMessage());
            return false;
        }
    }
}
