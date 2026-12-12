# Sistema de Encuestas Configurables

Aplicación web desarrollada como proyecto universitario para crear y administrar encuestas configurables, recopilar respuestas y generar recomendaciones según las respuestas de los usuarios.

## Tecnologías utilizadas

- Laravel 12 y PHP 8.4
- React y Vite
- MariaDB 11.4
- Docker y Docker Compose
- Git y GitHub Actions

## Funcionalidades

### Administración
- Inicio y cierre de sesión.
- Crear, editar y administrar preguntas.
- Activar o desactivar preguntas.
- Definir preguntas obligatorias.

### Encuesta pública
- Mostrar preguntas activas.
- Validar respuestas obligatorias.
- Guardar los envíos y sus respuestas.
- Generar recomendaciones según las respuestas.

### Base de datos
El sistema utiliza tres tablas principales:

- `preguntas`: almacena las preguntas y su configuración.
- `envios`: registra cada encuesta enviada.
- `respuestas`: almacena las respuestas relacionadas con cada envío y pregunta.

## Instalación y ejecución con Docker

1. Clonar el repositorio:

   `git clone https://github.com/JhosueJaco/encuesta-configurable.git`

2. Entrar en la carpeta:

   `cd encuesta-configurable`

3. Crear el archivo de entorno a partir del ejemplo:

   `cp .env.example .env`

4. Construir e iniciar los contenedores:

   `docker compose up -d --build`

5. Generar la clave de Laravel:

   `docker compose exec app php artisan key:generate`

6. Ejecutar las migraciones:

   `docker compose exec app php artisan migrate --force`

7. Abrir la aplicación:

   - Administración: http://localhost:8000/login
   - Encuesta pública: http://localhost:8000/encuesta

Para crear el usuario administrador, se puede utilizar Laravel Tinker:

`docker compose exec app php artisan tinker`

Luego crear el usuario con el modelo `User` y una contraseña segura. No se deben publicar credenciales reales en el repositorio.

## Pruebas automatizadas

Ejecutar:

`php artisan test`

Las pruebas verifican:

- Acceso protegido al administrador.
- Inicio y cierre de sesión.
- Envío correcto de encuestas.
- Validación de preguntas obligatorias.
- Exclusión de preguntas inactivas.

## Integración continua

GitHub Actions ejecuta automáticamente las pruebas cuando se realizan cambios en la rama `main` o se crea una solicitud de integración.

## Docker y publicación de imagen

El proyecto utiliza Docker Compose para ejecutar Laravel y MariaDB.

La imagen Docker se construye y publica automáticamente en GitHub Container Registry (GHCR).

Repositorio: https://github.com/JhosueJaco/encuesta-configurable

Paquete: https://github.com/users/JhosueJaco/packages

## Motor de recomendaciones

El sistema utiliza un motor de recomendaciones basado en reglas y palabras clave. Analiza las respuestas y genera sugerencias relacionadas con las ideas de negocio del usuario.

Este mecanismo funciona como un prototipo de recomendación inteligente y no utiliza un modelo de IA generativa externo.

## Autor

Proyecto universitario de Desarrollo Web.