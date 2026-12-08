<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    use HasUuids;

    protected $fillable = [
        'client_name_bn',
        'client_name_en',
        'role_bn',
        'role_en',
        'location_bn',
        'location_en',
        'project_type_bn',
        'project_type_en',
        'quote_bn',
        'quote_en',
        'rating',
        'is_nrb',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'is_nrb' => 'boolean',
        'is_active' => 'boolean',
        'rating' => 'integer',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'clientName' => ['bn' => $this->client_name_bn, 'en' => $this->client_name_en],
            'role' => ['bn' => $this->role_bn, 'en' => $this->role_en],
            'location' => ['bn' => $this->location_bn, 'en' => $this->location_en],
            'projectType' => ['bn' => $this->project_type_bn, 'en' => $this->project_type_en],
            'quote' => ['bn' => $this->quote_bn, 'en' => $this->quote_en],
            'rating' => $this->rating,
            'isNrb' => $this->is_nrb,
        ];
    }
}
