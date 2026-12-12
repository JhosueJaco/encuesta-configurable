<?php

namespace App\Http\Controllers;

use App\Models\Envio;
use App\Models\Pregunta;
use App\Models\Respuesta;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class EncuestaController extends Controller
{
    public function index()
    {
        $preguntas = Pregunta::where('activa', true)->get();

        return response()->json($preguntas);
    }

    public function store(Request $request)
    {
        $preguntas = Pregunta::where('activa', true)->get();

        $reglas = [];

        foreach ($preguntas as $pregunta) {
            $reglas['respuestas.' . $pregunta->id] = $pregunta->obligatoria
                ? 'required|string|max:2000'
                : 'nullable|string|max:2000';
        }

        $datos = $request->validate([
            'respuestas' => 'required|array',
            ...$reglas,
        ]);

        $resultado = DB::transaction(function () use ($preguntas, $datos) {
            $envio = Envio::create([
                'fecha' => now(),
            ]);

            foreach ($preguntas as $pregunta) {
                $valor = $datos['respuestas'][$pregunta->id] ?? null;

                if ($valor === null || $valor === '') {
                    continue;
                }

                Respuesta::create([
                    'envio_id' => $envio->id,
                    'pregunta_id' => $pregunta->id,
                    'pregunta_texto' => $pregunta->texto,
                    'valor' => $valor,
                ]);
            }

            return $envio->load('respuestas');
        });

        return response()->json([
            'mensaje' => 'Encuesta enviada correctamente',
            'envio' => $resultado,
        ], 201);
    }
}
