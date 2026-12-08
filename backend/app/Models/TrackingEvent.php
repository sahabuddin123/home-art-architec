<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class TrackingEvent extends Model
{
    use HasUuids;

    protected $fillable = [
        'event_name',
        'event_id',
        'source_url',
        'locale',
        'custom_data',
        'capi_forwarded',
        'ip_address',
        'user_agent',
    ];

    protected $casts = [
        'custom_data' => 'array',
        'capi_forwarded' => 'boolean',
    ];
}
