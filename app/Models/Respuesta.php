<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Respuesta extends Model
{
    protected $table = 'respuestas';

    protected $fillable = [
        'envio_id',
        'pregunta_id',
        'pregunta_texto',
        'valor',
    ];

    public function envio(): BelongsTo
    {
        return $this->belongsTo(Envio::class);
    }

    public function pregunta(): BelongsTo
    {
        return $this->belongsTo(Pregunta::class);
    }
}