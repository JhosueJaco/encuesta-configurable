import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';

function App() {
    const ruta = window.location.pathname;

    const [preguntas, setPreguntas] = useState([]);
    const [texto, setTexto] = useState('');
    const [activa, setActiva] = useState(true);
    const [obligatoria, setObligatoria] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [editandoId, setEditandoId] = useState(null);
    const [respuestas, setRespuestas] = useState({});
    const [resultado, setResultado] = useState(null);
    const [cargando, setCargando] = useState(false);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const csrf = document.querySelector('meta[name="csrf-token"]')?.content;

    // Cargar preguntas según la página
    const cargarPreguntas = async () => {
        try {
            const url = ruta === '/encuesta'
                ? '/encuesta/preguntas'
                : '/admin/preguntas';

            const respuesta = await axios.get(url);
            setPreguntas(respuesta.data);
        } catch (error) {
            setMensaje('Error al cargar las preguntas.');
        }
    };

    useEffect(() => {
        if (ruta === '/admin' || ruta === '/encuesta') {
            cargarPreguntas();
        }
    }, []);

    // Iniciar sesión
    const iniciarSesion = async (e) => {
        e.preventDefault();
        setCargando(true);
        setMensaje('');

        try {
            await axios.post('/login', {
                email,
                password
            }, {
                headers: {
                    'X-CSRF-TOKEN': csrf,
                    'Accept': 'application/json'
                }
            });

            window.location.href = '/admin';
        } catch (error) {
            setMensaje(
                error.response?.data?.mensaje ||
                'No se pudo iniciar sesión. Revisa tus datos.'
            );
        } finally {
            setCargando(false);
        }
    };

    // Cerrar sesión
    const cerrarSesion = async () => {
        try {
            await axios.post('/logout', {}, {
                headers: {
                    'X-CSRF-TOKEN': csrf,
                    'Accept': 'application/json'
                }
            });

            window.location.href = '/login';
        } catch (error) {
            setMensaje('No se pudo cerrar la sesión.');
        }
    };

    const editarPregunta = (pregunta) => {
        setEditandoId(pregunta.id);
        setTexto(pregunta.texto);
        setActiva(pregunta.activa);
        setObligatoria(pregunta.obligatoria);
        setMensaje('Editando pregunta...');
    };

    const cambiarEstado = async (pregunta) => {
        try {
            await axios.put(`/admin/preguntas/${pregunta.id}`, {
                texto: pregunta.texto,
                activa: !pregunta.activa,
                obligatoria: pregunta.obligatoria
            }, {
                headers: { 'X-CSRF-TOKEN': csrf }
            });

            setMensaje('Estado actualizado correctamente.');
            cargarPreguntas();
        } catch (error) {
            setMensaje('No se pudo cambiar el estado.');
        }
    };

    const guardarPregunta = async (e) => {
        e.preventDefault();

        try {
            const datos = { texto, activa, obligatoria };

            if (editandoId) {
                await axios.put(`/admin/preguntas/${editandoId}`, datos, {
                    headers: { 'X-CSRF-TOKEN': csrf }
                });
            } else {
                await axios.post('/admin/preguntas', datos, {
                    headers: { 'X-CSRF-TOKEN': csrf }
                });
            }

            setEditandoId(null);
            setTexto('');
            setActiva(true);
            setObligatoria(false);
            setMensaje('Pregunta guardada correctamente.');
            cargarPreguntas();
        } catch (error) {
            setMensaje(
                error.response?.data?.message ||
                'No se pudo guardar la pregunta.'
            );
        }
    };

    const enviarEncuesta = async (e) => {
        e.preventDefault();

        if (cargando) return;

        setCargando(true);
        setMensaje('');

        try {
            const respuesta = await axios.post('/encuesta', {
                respuestas
            }, {
                headers: { 'X-CSRF-TOKEN': csrf }
            });

            const envioId = respuesta.data.envio.id;

            const recomendacionesResponse = await axios.get(
                `/recomendaciones/${envioId}`
            );

            setResultado(recomendacionesResponse.data.recomendaciones);
            setMensaje('Encuesta enviada correctamente.');
        } catch (error) {
            console.error(error);
            setMensaje(
                error.response?.data?.message ||
                'No se pudo enviar la encuesta. Revisa tus respuestas.'
            );
        } finally {
            setCargando(false);
        }
    };

    // Pantalla de inicio de sesión
    if (ruta === '/login') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
                <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
                    <h1 className="text-3xl font-bold text-slate-800 text-center">
                        EncuestaApp
                    </h1>

                    <p className="text-slate-500 text-center mt-2 mb-8">
                        Acceso exclusivo para administradores
                    </p>

                    <form onSubmit={iniciarSesion} className="space-y-5">
                        <div>
                            <label className="block font-medium mb-2">
                                Correo electrónico
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border border-slate-300 rounded-lg p-3"
                                placeholder="admin@encuesta.local"
                                required
                            />
                        </div>

                        <div>
                            <label className="block font-medium mb-2">
                                Contraseña
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border border-slate-300 rounded-lg p-3"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={cargando}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-3 rounded-lg font-semibold"
                        >
                            {cargando ? 'Ingresando...' : 'Iniciar sesión'}
                        </button>
                    </form>

                    {mensaje && (
                        <p className="mt-4 text-center text-red-600">
                            {mensaje}
                        </p>
                    )}

                    <a
                        href="/encuesta"
                        className="block text-center mt-6 text-blue-600 hover:underline"
                    >
                        Ir a la encuesta pública
                    </a>
                </div>
            </div>
        );
    }

    // Encuesta pública
    if (ruta === '/encuesta') {
        const preguntasActivas = preguntas.filter(p => p.activa);

        return (
            <div className="min-h-screen bg-slate-100 p-6">
                <div className="max-w-3xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-sm p-8">
                        <h1 className="text-3xl font-bold text-slate-800">
                            Encuesta de emprendimiento
                        </h1>

                        <p className="text-slate-500 mt-2 mb-8">
                            Responde estas preguntas para recibir orientación
                            sobre tu idea de negocio.
                        </p>

                        {resultado ? (
                            <div>
                                <h2 className="text-2xl font-bold text-green-700">
                                    ¡Encuesta enviada correctamente!
                                </h2>

                                <p className="mt-3 text-slate-600">
                                    Estas son tus recomendaciones personalizadas:
                                </p>

                                <div className="mt-6 space-y-4">
                                    {resultado.map((item, index) => (
                                        <div
                                            key={index}
                                            className="border border-blue-200 bg-blue-50 rounded-xl p-5"
                                        >
                                            <p className="font-semibold text-slate-800">
                                                Pregunta: {item.pregunta}
                                            </p>

                                            <p className="mt-2 text-slate-600">
                                                Tu respuesta: {item.respuesta}
                                            </p>

                                            <p className="mt-3 font-semibold text-blue-800">
                                                Recomendación:
                                            </p>

                                            <p className="mt-1 text-slate-700">
                                                {item.recomendacion}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => {
                                        setResultado(null);
                                        setRespuestas({});
                                        setMensaje('');
                                    }}
                                    className="mt-6 bg-blue-600 text-white px-5 py-3 rounded-lg"
                                >
                                    Responder otra vez
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={enviarEncuesta} className="space-y-6">
                                {preguntasActivas.map((pregunta, indice) => (
                                    <div key={pregunta.id}>
                                        <label className="block font-semibold mb-2">
                                            {indice + 1}. {pregunta.texto}
                                            {pregunta.obligatoria && (
                                                <span className="text-red-600"> *</span>
                                            )}
                                        </label>

                                        <textarea
                                            value={respuestas[pregunta.id] || ''}
                                            onChange={(e) => setRespuestas({
                                                ...respuestas,
                                                [pregunta.id]: e.target.value
                                            })}
                                            required={pregunta.obligatoria}
                                            rows="3"
                                            className="w-full border border-slate-300 rounded-lg p-3"
                                            placeholder="Escribe tu respuesta..."
                                        />
                                    </div>
                                ))}

                                {preguntasActivas.length === 0 && (
                                    <p>No hay preguntas disponibles actualmente.</p>
                                )}

                                <button
                                    type="submit"
                                    disabled={cargando || preguntasActivas.length === 0}
                                    className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3 rounded-lg"
                                >
                                    {cargando ? 'Enviando...' : 'Enviar encuesta'}
                                </button>
                            </form>
                        )}

                        {mensaje && (
                            <p className="mt-4 text-blue-700">{mensaje}</p>
                        )}

                        <a
                            href="/admin"
                            className="block mt-8 text-blue-600 hover:underline"
                        >
                            Acceso de administrador
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    // Panel administrativo
    return (
        <div className="min-h-screen flex bg-slate-100">
            <aside className="w-64 bg-slate-900 text-white p-6">
                <h1 className="text-2xl font-bold mb-10">EncuestaApp</h1>

                <nav className="space-y-3">
                    <p className="text-slate-400 text-sm uppercase">
                        Administración
                    </p>

                    <a href="/admin" className="block bg-blue-600 p-3 rounded-lg">
                        Gestión de preguntas
                    </a>

                    <a
                        href="/encuesta"
                        className="block p-3 rounded-lg hover:bg-slate-800"
                    >
                        Ver encuesta
                    </a>

                    <button
                        onClick={cerrarSesion}
                        className="w-full text-left block p-3 rounded-lg hover:bg-red-700 mt-6"
                    >
                        Cerrar sesión
                    </button>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <header className="mb-8">
                    <h2 className="text-3xl font-bold text-slate-800">
                        Gestión de preguntas
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Administra las preguntas de tu encuesta.
                    </p>
                </header>

                <section className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-semibold mb-4">
                        {editandoId ? 'Editar pregunta' : 'Crear nueva pregunta'}
                    </h3>

                    <form onSubmit={guardarPregunta} className="space-y-4">
                        <div>
                            <label className="block mb-2 font-medium">
                                Texto de la pregunta
                            </label>

                            <input
                                type="text"
                                value={texto}
                                onChange={(e) => setTexto(e.target.value)}
                                className="w-full border border-slate-300 rounded-lg p-3"
                                required
                            />
                        </div>

                        <div className="flex gap-6">
                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={activa}
                                    onChange={(e) => setActiva(e.target.checked)}
                                />
                                Pregunta activa
                            </label>

                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={obligatoria}
                                    onChange={(e) => setObligatoria(e.target.checked)}
                                />
                                Obligatoria
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
                        >
                            {editandoId ? 'Actualizar pregunta' : 'Guardar pregunta'}
                        </button>

                        {editandoId && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditandoId(null);
                                    setTexto('');
                                    setActiva(true);
                                    setObligatoria(false);
                                }}
                                className="ml-3 text-slate-600"
                            >
                                Cancelar edición
                            </button>
                        )}
                    </form>

                    {mensaje && (
                        <p className="mt-4 text-blue-700">{mensaje}</p>
                    )}
                </section>

                <section className="bg-white p-6 rounded-xl shadow-sm mt-6">
                    <h3 className="text-xl font-semibold mb-4">
                        Preguntas registradas
                    </h3>

                    <div className="space-y-3">
                        {preguntas.map((pregunta) => (
                            <div
                                key={pregunta.id}
                                className="border border-slate-200 rounded-lg p-4"
                            >
                                <p className="font-medium">{pregunta.texto}</p>

                                <div className="flex gap-3 mt-2 text-sm items-center">
                                    <span>
                                        {pregunta.activa ? 'Activa' : 'Inactiva'}
                                    </span>

                                    <span>
                                        {pregunta.obligatoria ? 'Obligatoria' : 'Opcional'}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => editarPregunta(pregunta)}
                                        className="text-blue-600"
                                    >
                                        Editar
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => cambiarEstado(pregunta)}
                                        className="text-orange-600"
                                    >
                                        {pregunta.activa ? 'Desactivar' : 'Activar'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

createRoot(document.getElementById('app')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
