<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Chat extends Model
{
    protected $fillable = [
        'name',
        'chat_avatar'
    ];

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'chat_members');
    }

    public function messages(): HasMany
    {
        return $this->hasMany(Message::class);
    }

    public function latest_message(): HasOne
    {
        return $this->hasOne(Message::class)->latestOfMany();
    }

}
