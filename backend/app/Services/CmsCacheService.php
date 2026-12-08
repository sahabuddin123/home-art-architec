<?php

namespace App\Services;

use App\Models\AdminAuditLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Redis;

class CmsCacheService
{
    public const TTL_SECONDS = 900; // 15 minutes Redis cache, invalidated immediately on Admin writes

    public const KEYS = [
        'bootstrap' => 'cms:v2:bootstrap',
        'services' => 'cms:v2:services',
        'projects' => 'cms:v2:projects:all',
        'articles' => 'cms:v2:articles',
        'faqs' => 'cms:v2:faqs',
        'packages' => 'cms:v2:packages',
        'testimonials' => 'cms:v2:testimonials',
    ];

    public static function remember(string $key, callable $callback): mixed
    {
        return Cache::remember($key, self::TTL_SECONDS, $callback);
    }

    public static function flushAllPublicCaches(): void
    {
        foreach (self::KEYS as $key) {
            Cache::forget($key);
        }

        // Bump version counter in Redis so dynamic slug keys also invalidate cleanly
        $currentVersion = (int) Cache::get('cms:v2:version', 1);
        Cache::forever('cms:v2:version', $currentVersion + 1);
    }

    public static function versionedKey(string $suffix): string
    {
        $ver = (int) Cache::get('cms:v2:version', 1);

        return "cms:v2:r{$ver}:{$suffix}";
    }

    public static function systemDiagnostics(): array
    {
        $dbDriver = config('database.default');
        $cacheDriver = config('cache.default');
        $pgVersion = null;
        $redisPing = false;
        $redisMemory = null;

        try {
            if ($dbDriver === 'pgsql') {
                $pgVersion = DB::selectOne('SELECT version() as v')?->v;
            } else {
                $pgVersion = $dbDriver;
            }
        } catch (\Throwable $e) {
            $pgVersion = 'Error: ' . $e->getMessage();
        }

        try {
            if ($cacheDriver === 'redis') {
                $pong = Redis::connection()->ping();
                $redisPing = str_contains(strtoupper((string) $pong), 'PONG') || $pong === true;
                $info = Redis::connection()->info('memory');
                $redisMemory = $info['used_memory_human'] ?? ($info['Memory']['used_memory_human'] ?? 'Active');
            }
        } catch (\Throwable) {
            $redisPing = false;
        }

        return [
            'db_connection' => $dbDriver,
            'db_version' => $pgVersion,
            'cache_store' => $cacheDriver,
            'redis_connected' => $redisPing,
            'redis_memory' => $redisMemory,
            'cache_generation' => (int) Cache::get('cms:v2:version', 1),
        ];
    }

    public static function recordAudit(
        Request $request,
        string $action,
        ?string $entityType = null,
        ?string $entityId = null,
        array $metadata = []
    ): void {
        $user = $request->user();

        AdminAuditLog::query()->create([
            'user_id' => $user?->id,
            'user_email' => $user?->email ?? ($metadata['email'] ?? null),
            'action' => $action,
            'entity_type' => $entityType,
            'entity_id' => $entityId,
            'metadata' => $metadata,
            'ip_address' => $request->ip(),
            'user_agent' => substr((string) $request->userAgent(), 0, 500),
        ]);
    }
}
