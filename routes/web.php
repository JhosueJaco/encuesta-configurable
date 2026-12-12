<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\PreguntaController;
use App\Http\Controllers\EncuestaController;
use App\Http\Controllers\RecomendacionController;
use App\Http\Controllers\AuthController;

// Página principal
Route::get('/', function () {
    return view('welcome');
});

// Inicio de sesión
Route::get('/login', function () {
    return view('welcome');
})->name('login');

Route::post('/login', [AuthController::class, 'login']);

// Administración protegida
Route::middleware('auth')->group(function () {

    Route::get('/admin', function () {
        return view('welcome');
    });

    Route::apiResource('admin/preguntas', PreguntaController::class);

    Route::post('/logout', [AuthController::class, 'logout']);
});

// Encuesta pública
Route::get('/encuesta', function () {
    return view('welcome');
});

Route::get('/encuesta/preguntas', [EncuestaController::class, 'index']);

Route::post('/encuesta', [EncuestaController::class, 'store']);

// Recomendaciones
Route::get('/recomendaciones/{envioId}', [
    RecomendacionController::class,
    'generar'
]);
