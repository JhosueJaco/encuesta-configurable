<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AutenticacionTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_no_puede_entrar_sin_iniciar_sesion(): void
    {
        $this->get('/admin')
            ->assertRedirect('/login');
    }

    public function test_administrador_puede_iniciar_sesion(): void
    {
        $usuario = User::create([
            'name' => 'Administrador',
            'email' => 'admin@encuesta.local',
            'password' => Hash::make('AdminEncuesta2026!'),
        ]);

        $this->postJson('/login', [
            'email' => 'admin@encuesta.local',
            'password' => 'AdminEncuesta2026!',
        ])->assertOk();

        $this->assertAuthenticatedAs($usuario);
    }

    public function test_administrador_puede_cerrar_sesion(): void
    {
        $usuario = User::factory()->create();

        $this->actingAs($usuario)
            ->postJson('/logout')
            ->assertOk();

        $this->assertGuest();
    }
}
