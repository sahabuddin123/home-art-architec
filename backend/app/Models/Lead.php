<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    use HasUuids;

    protected $fillable = [
        'name',
        'phone',
        'email',
        'location',
        'service_requested',
        'land_size',
        'floors',
        'message',
        'locale',
        'source',
        'status',
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'fbp',
        'fbc',
        'ip_address',
        'user_agent',
    ];
}
