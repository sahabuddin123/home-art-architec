<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasUuids;

    protected $fillable = [
        'slug',
        'category',
        'category_label_bn',
        'category_label_en',
        'title_bn',
        'title_en',
        'excerpt_bn',
        'excerpt_en',
        'sections_bn',
        'sections_en',
        'key_takeaways_bn',
        'key_takeaways_en',
        'image',
        'author_bn',
        'author_en',
        'read_time_bn',
        'read_time_en',
        'published_date',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'sections_bn' => 'array',
        'sections_en' => 'array',
        'key_takeaways_bn' => 'array',
        'key_takeaways_en' => 'array',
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
            'excerpt' => ['bn' => $this->excerpt_bn, 'en' => $this->excerpt_en],
            'sections' => [
                'bn' => $this->sections_bn ?? [],
                'en' => $this->sections_en ?? [],
            ],
            'keyTakeaways' => [
                'bn' => $this->key_takeaways_bn ?? [],
                'en' => $this->key_takeaways_en ?? [],
            ],
            'image' => $this->image,
            'author' => ['bn' => $this->author_bn, 'en' => $this->author_en],
            'readTime' => ['bn' => $this->read_time_bn, 'en' => $this->read_time_en],
            'publishedDate' => $this->published_date,
        ];
    }
}
