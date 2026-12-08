<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasUuids;

    protected $fillable = [
        'slug',
        'icon',
        'image',
        'category',
        'title_bn',
        'title_en',
        'short_description_bn',
        'short_description_en',
        'full_description_bn',
        'full_description_en',
        'deliverables_bn',
        'deliverables_en',
        'process_steps_bn',
        'process_steps_en',
        'required_docs_bn',
        'required_docs_en',
        'estimated_timeline_bn',
        'estimated_timeline_en',
        'starting_rate_bn',
        'starting_rate_en',
        'featured',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'deliverables_bn' => 'array',
        'deliverables_en' => 'array',
        'process_steps_bn' => 'array',
        'process_steps_en' => 'array',
        'required_docs_bn' => 'array',
        'required_docs_en' => 'array',
        'featured' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'icon' => $this->icon,
            'image' => $this->image ?? '/images/projects/proj-duplex-1.jpg',
            'category' => $this->category,
            'title' => ['bn' => $this->title_bn, 'en' => $this->title_en],
            'shortDescription' => ['bn' => $this->short_description_bn, 'en' => $this->short_description_en],
            'fullDescription' => [
                'bn' => $this->full_description_bn ?? $this->short_description_bn,
                'en' => $this->full_description_en ?? $this->short_description_en,
            ],
            'deliverables' => [
                'bn' => $this->deliverables_bn ?? [],
                'en' => $this->deliverables_en ?? [],
            ],
            'processSteps' => [
                'bn' => $this->process_steps_bn ?? [],
                'en' => $this->process_steps_en ?? [],
            ],
            'requiredDocs' => [
                'bn' => $this->required_docs_bn ?? [],
                'en' => $this->required_docs_en ?? [],
            ],
            'estimatedTimeline' => [
                'bn' => $this->estimated_timeline_bn ?? '',
                'en' => $this->estimated_timeline_en ?? '',
            ],
            'startingRate' => [
                'bn' => $this->starting_rate_bn ?? '',
                'en' => $this->starting_rate_en ?? '',
            ],
            'featured' => $this->featured,
        ];
    }
}
