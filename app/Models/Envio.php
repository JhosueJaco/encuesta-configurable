<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Envio extends Model
{
    protected $table = 'envios';

    protected $fillable = [
        'fecha',
    ];

    protected function casts(): array
    {
        return [
            'fecha' => 'datetime',
        ];
    }

    public function respuestas(): HasMany
    {
        return $this->hasMany(Respuesta::class);
    }
}