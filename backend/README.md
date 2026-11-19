# login-project — API de autenticación

API de registro y login de usuarios: guarda las cuentas en PostgreSQL, entrega un JWT al iniciar sesión y permite consultar el perfil del usuario autenticado.

## Arquitectura

NestJS organiza el backend en módulos, controladores y servicios:

- `AppModule` carga `ConfigModule.forRoot()` y monta `AuthModule` y `DatabaseModule`.
- `AuthModule`: `AuthController` (rutas HTTP), `AuthService` (lógica), `AuthGuard` (valida el JWT) y `JwtModule` configurado con `JWT_SECRET`.
- `DatabaseModule`: `DatabaseService`, un `Pool` de `pg` con consultas parametrizadas.
- Los controladores reciben los servicios por **inyección de dependencias**; no los importan a mano.

## Stack

- NestJS 12 + TypeScript
- PostgreSQL 17 con el driver `pg` (sin ORM)
- JWT con vencimiento de 15 minutos y contraseñas con bcrypt

## Requisitos

- Node.js 20 o superior
- Docker y Docker Compose (para PostgreSQL)

## Variables de entorno

`backend/.env`:

| Variable | Para qué sirve |
|---|---|
| `PGHOST` | host de PostgreSQL |
| `PGPORT` | puerto, 5432 |
| `PGUSER` | usuario de la base |
| `PGPASSWORD` | contraseña de ese usuario |
| `PGDATABASE` | nombre de la base |
| `JWT_SECRET` | clave con la que se firman y verifican los tokens |

`.env` en la raíz (la usa `compose.yaml`):

| Variable | Para qué sirve |
|---|---|
| `POSTGRES_PASSWORD` | contraseña del usuario que crea el contenedor |

Los valores de conexión los defines tú para que la API se conecte a ese PostgreSQL. Si falta `JWT_SECRET`, la aplicación **no arranca** (`getOrThrow` en `JwtModule`). Si falta una variable de conexión, el `Pool` puede usar valores por defecto y el error aparece en la **primera consulta**: por eso conviene revisar el `.env` antes de levantar.

## Cómo levantarlo

1. Desde la raíz: `docker compose up -d`
2. Comprueba que el contenedor está arriba: `docker compose ps`
3. `cd backend`
4. `npm install`
5. Crea `backend/.env` con las variables de la tabla
6. `npm run start:dev`
7. La API queda en `http://localhost:3000`

## Endpoints

| Método | Ruta | Auth | Body | Respuesta |
|---|---|---|---|---|
| POST | `/auth/register` | no | `{ email, password, nombre_usuario }` | 201 con `{ id, email }` |
| POST | `/auth/login` | no | `{ email, password }` | 200 con `{ access_token, user }` |
| GET | `/auth/me` | Bearer | — | 200 con `{ id, email, nombre_usuario }` |
| GET | `/auth` | no | — | texto de salud |

Ejemplos con `curl`:

```bash
# Registro
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"prueba@prueba.com","password":"claveDePrueba123","nombre_usuario":"prueba"}'

# Login: guarda el token de la respuesta
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"prueba@prueba.com","password":"claveDePrueba123"}'

# Perfil autenticado (sustituye $TOKEN)
curl http://localhost:3000/auth/me \
  -H "Authorization: Bearer $TOKEN"

# Salud
curl http://localhost:3000/auth
```

En PowerShell, `curl` es un alias de `Invoke-WebRequest`; usa `curl.exe` o `Invoke-RestMethod`:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:3000/auth/login" `
  -ContentType "application/json" `
  -Body '{"email":"prueba@prueba.com","password":"claveDePrueba123"}'
```

## Pruebas y calidad

```bash
npm test        # tests unitarios con vitest
npm run build   # compila a dist/
npm run lint    # oxlint
```
