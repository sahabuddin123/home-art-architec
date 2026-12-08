<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasUuids;

    protected $fillable = [
        'slug',
        'category',
        'category_label_bn',
        'category_label_en',
        'title_bn',
        'title_en',
        'client_bn',
        'client_en',
        'location_bn',
        'location_en',
        'district',
        'area_sqft',
        'floors_bn',
        'floors_en',
        'foundation_bn',
        'foundation_en',
        'structural_system_bn',
        'structural_system_en',
        'status',
        'year',
        'image',
        'gallery',
        'summary_bn',
        'summary_en',
        'challenge_bn',
        'challenge_en',
        'solution_bn',
        'solution_en',
        'highlights_bn',
        'highlights_en',
        'featured',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'gallery' => 'array',
        'highlights_bn' => 'array',
        'highlights_en' => 'array',
        'featured' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'category' => $this->category,
            'categoryLabel' => ['bn' => $this->category_label_bn, 'en' => $this->category_label_en],
            'title' => ['bn' => $this->title_bn, 'en' => $this->title_en],
            'client' => ['bn' => $this->client_bn ?? '', 'en' => $this->client_en ?? ''],
            'location' => ['bn' => $this->location_bn, 'en' => $this->location_en],
            'district' => $this->district,
            'areaSqft' => $this->area_sqft ?? '',
            'floors' => ['bn' => $this->floors_bn ?? '', 'en' => $this->floors_en ?? ''],
            'foundation' => ['bn' => $this->foundation_bn ?? '', 'en' => $this->foundation_en ?? ''],
            'structuralSystem' => ['bn' => $this->structural_system_bn ?? '', 'en' => $this->structural_system_en ?? ''],
            'status' => $this->status,
            'year' => $this->year,
            'image' => $this->image,
            'gallery' => $this->gallery ?? [$this->image],
            'summary' => ['bn' => $this->summary_bn, 'en' => $this->summary_en],
            'challenge' => ['bn' => $this->challenge_bn ?? '', 'en' => $this->challenge_en ?? ''],
            'solution' => ['bn' => $this->solution_bn ?? '', 'en' => $this->solution_en ?? ''],
            'engineeringHighlights' => [
                'bn' => $this->highlights_bn ?? [],
                'en' => $this->highlights_en ?? [],
            ],
            'featured' => $this->featured,
        ];
    }
}
