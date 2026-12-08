<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class MediaAsset extends Model
{
    use HasUuids;

    protected $fillable = [
        'original_name',
        'file_path',
        'public_url',
        'mime_type',
        'size_bytes',
        'alt_bn',
        'alt_en',
        'folder',
        'uploaded_by',
    ];
}
