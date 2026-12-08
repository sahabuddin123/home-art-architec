<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class DesignPackage extends Model
{
    use HasUuids;

    protected $fillable = [
        'slug',
        'badge_bn',
        'badge_en',
        'name_bn',
        'name_en',
        'ideal_for_bn',
        'ideal_for_en',
        'rate_label_bn',
        'rate_label_en',
        'unit_bn',
        'unit_en',
        'features_bn',
        'features_en',
        'highlighted',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'features_bn' => 'array',
        'features_en' => 'array',
        'highlighted' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'badge' => ['bn' => $this->badge_bn ?? '', 'en' => $this->badge_en ?? ''],
            'name' => ['bn' => $this->name_bn, 'en' => $this->name_en],
            'idealFor' => ['bn' => $this->ideal_for_bn, 'en' => $this->ideal_for_en],
            'rateLabel' => ['bn' => $this->rate_label_bn, 'en' => $this->rate_label_en],
            'unit' => ['bn' => $this->unit_bn, 'en' => $this->unit_en],
            'features' => [
                'bn' => $this->features_bn ?? [],
                'en' => $this->features_en ?? [],
            ],
            'highlighted' => $this->highlighted,
        ];
    }
}
