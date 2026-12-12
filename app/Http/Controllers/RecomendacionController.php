<?php

namespace App\Http\Controllers;

use App\Models\Respuesta;

class RecomendacionController extends Controller
{
    public function generar($envioId)
    {
        $respuestas = Respuesta::where('envio_id', $envioId)->get();

        if ($respuestas->isEmpty()) {
            return response()->json([
                'mensaje' => 'No se encontraron respuestas.'
            ], 404);
        }

        $recomendaciones = [];

        foreach ($respuestas as $respuesta) {
            $valor = mb_strtolower($respuesta->valor);

            if (
                str_contains($valor, 'comida') ||
                str_contains($valor, 'restaurante') ||
                str_contains($valor, 'alimento')
            ) {
                $consejo = 'Puedes iniciar un negocio de alimentos. Investiga los gustos de tus clientes, calcula los costos de ingredientes y comienza con un menú pequeño.';
            } elseif (
                str_contains($valor, 'ropa') ||
                str_contains($valor, 'moda') ||
                str_contains($valor, 'vestir')
            ) {
                $consejo = 'Considera una tienda de ropa física u online. Identifica un público específico y empieza con pocas unidades para probar la demanda.';
            } elseif (
                str_contains($valor, 'tecnología') ||
                str_contains($valor, 'tecnologia') ||
                str_contains($valor, 'computadora')
            ) {
                $consejo = 'Puedes ofrecer servicios tecnológicos, soporte técnico o venta de accesorios. Identifica qué problema tecnológico necesitan resolver tus clientes.';
            } elseif (
                str_contains($valor, 'belleza') ||
                str_contains($valor, 'estética') ||
                str_contains($valor, 'estetica')
            ) {
                $consejo = 'Un negocio de belleza puede ser una buena opción. Investiga los servicios más solicitados y calcula la inversión en equipos y materiales.';
            } elseif (
                str_contains($valor, 'educación') ||
                str_contains($valor, 'educacion') ||
                str_contains($valor, 'clases')
            ) {
                $consejo = 'Puedes desarrollar un negocio de tutorías o cursos. Elige una materia en la que tengas conocimientos y define a qué estudiantes quieres ayudar.';
            } else {
                $consejo = 'Investiga el mercado relacionado con tu idea, identifica a tus posibles clientes y comienza con una prueba pequeña antes de realizar una inversión grande.';
            }

            $recomendaciones[] = [
                'pregunta' => $respuesta->pregunta_texto,
                'respuesta' => $respuesta->valor,
                'recomendacion' => $consejo
            ];
        }

        return response()->json([
            'mensaje' => 'Recomendaciones generadas correctamente.',
            'recomendaciones' => $recomendaciones
        ]);
    }
}
