<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Faq extends Model
{
    use HasUuids;

    protected $fillable = [
        'category',
        'question_bn',
        'question_en',
        'answer_bn',
        'answer_en',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'category' => $this->category,
            'question' => ['bn' => $this->question_bn, 'en' => $this->question_en],
            'answer' => ['bn' => $this->answer_bn, 'en' => $this->answer_en],
        ];
    }
}
