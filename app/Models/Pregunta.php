<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Pregunta extends Model
{
    protected $table = 'preguntas';

    protected $fillable = [
        'texto',
        'activa',
        'obligatoria',
    ];

    protected function casts(): array
    {
        return [
            'activa' => 'boolean',
            'obligatoria' => 'boolean',
        ];
    }

    public function respuestas(): HasMany
    {
        return $this->hasMany(Respuesta::class);
    }
}