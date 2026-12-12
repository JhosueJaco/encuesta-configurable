<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Pregunta;
use Illuminate\Http\Request;

class PreguntaController extends Controller
{
    public function index()
    {
        $preguntas = Pregunta::latest()->get();

        return response()->json($preguntas);
    }

    public function create()
    {
        return response()->json([
            'mensaje' => 'Formulario para crear preguntas'
        ]);
    }

    public function store(Request $request)
    {
        $datos = $request->validate([
            'texto' => 'required|string|max:255',
            'activa' => 'boolean',
            'obligatoria' => 'boolean',
        ]);

        $pregunta = Pregunta::create($datos);

        return response()->json([
            'mensaje' => 'Pregunta creada correctamente',
            'pregunta' => $pregunta
        ], 201);
    }

    public function show(Pregunta $pregunta)
    {
        return response()->json($pregunta);
    }

    public function edit(Pregunta $pregunta)
    {
        return response()->json($pregunta);
    }

    public function update(Request $request, Pregunta $pregunta)
    {
        $datos = $request->validate([
            'texto' => 'sometimes|required|string|max:255',
            'activa' => 'sometimes|boolean',
            'obligatoria' => 'sometimes|boolean',
        ]);

        $pregunta->update($datos);

        return response()->json([
            'mensaje' => 'Pregunta actualizada correctamente',
            'pregunta' => $pregunta
        ]);
    }

    public function destroy(Pregunta $pregunta)
    {
        $pregunta->delete();

        return response()->json([
            'mensaje' => 'Pregunta eliminada correctamente'
        ]);
    }
}
