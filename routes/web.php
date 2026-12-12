<?php
use App\Http\Controllers\RecomendacionController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\PreguntaController;
use App\Http\Controllers\EncuestaController;

Route::get('/recomendaciones/{envioId}', [RecomendacionController::class, 'generar']);

Route::get('/', function () {
    return view('welcome');
});

Route::get('/admin', function () {
    return view('welcome');
});

Route::prefix('admin')->group(function () {
    Route::apiResource('preguntas', PreguntaController::class);
});

Route::get('/encuesta', function () {
    return view('welcome');
});

Route::get('/encuesta/preguntas', [EncuestaController::class, 'index']);

Route::post('/encuesta', [EncuestaController::class, 'store']);
