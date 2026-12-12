<?php

namespace Tests\Feature;

use App\Models\Pregunta;
use App\Models\Envio;
use App\Models\Respuesta;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class EncuestaTest extends TestCase
{
    use RefreshDatabase;

    public function test_encuesta_valida_guarda_el_envio_y_sus_respuestas(): void
    {
        $pregunta = Pregunta::create([
            'texto' => '¿Qué negocio deseas iniciar?',
            'activa' => true,
            'obligatoria' => true,
        ]);

        $response = $this->postJson('/encuesta', [
            'respuestas' => [
                $pregunta->id => 'Un restaurante',
            ],
        ]);

        $response->assertCreated();

        $this->assertDatabaseCount('envios', 1);
        $this->assertDatabaseCount('respuestas', 1);
        $this->assertDatabaseHas('respuestas', [
            'pregunta_id' => $pregunta->id,
            'valor' => 'Un restaurante',
        ]);
    }

    public function test_pregunta_obligatoria_sin_respuesta_rechaza_el_envio(): void
    {
        Pregunta::create([
            'texto' => '¿Qué negocio deseas iniciar?',
            'activa' => true,
            'obligatoria' => true,
        ]);

        $response = $this->postJson('/encuesta', [
            'respuestas' => [],
        ]);

        $response->assertUnprocessable();

        $this->assertDatabaseCount('envios', 0);
        $this->assertDatabaseCount('respuestas', 0);
    }

    public function test_preguntas_inactivas_no_se_incluyen_en_la_encuesta(): void
    {
        Pregunta::create([
            'texto' => 'Pregunta activa',
            'activa' => true,
            'obligatoria' => false,
        ]);

        Pregunta::create([
            'texto' => 'Pregunta inactiva',
            'activa' => false,
            'obligatoria' => false,
        ]);

        $response = $this->getJson('/encuesta/preguntas');

        $response->assertOk();
        $response->assertJsonFragment([
            'texto' => 'Pregunta activa',
        ]);
        $response->assertJsonMissing([
            'texto' => 'Pregunta inactiva',
        ]);
    }
}
