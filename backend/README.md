# Librería Allegados · Backend

API REST de la Librería Allegados, hecha con Express y PostgreSQL.

## Tecnologías

- Express
- pg (PostgreSQL)
- jsonwebtoken (JWT)
- bcryptjs
- cors
- multer
- nodemon, jest y supertest

Las variables de entorno se cargan con `node --env-file`, por lo que se necesita Node 20.6 o superior.

## Instalación

```bash
npm install
cp .env.example .env
cp .env.test.example .env.test
```

Completa `DB_USER`, `DB_PASSWORD` y `JWT_SECRET` en ambos archivos.

```bash
npm run db:crear   # crea la base allegados con sus tablas y datos de prueba
npm run dev        # levanta la API en http://localhost:3000
```

## Tests

```bash
npm run db:test    # crea la base allegados_test
npm test
```

## Pruebas con Thunder Client

En `thunder/` está la colección con todas las rutas y el entorno `Allegados local`.

1. En Thunder Client, importa `thunder-collection_Allegados.json` (Collections › Import) y `thunder-environment_Allegados.json` (Env › Import).
2. Activa el entorno `Allegados local`.
3. Ejecuta **Login cliente** y **Login admin**: cada uno guarda su token en el entorno y las demás rutas lo usan.

## Usuarios de prueba

Contraseña de ambos: `12345678`

- Cliente: `cliente@allegados.cl`
- Administrador: `admin@allegados.cl`

## Estructura

```
backend/
├── config/        conexión a PostgreSQL
├── controllers/   reciben la petición y arman la respuesta
├── database/      schema.sql, seed.sql y script para crear la base
├── middlewares/   token, rol admin, validación de datos, imágenes y errores
├── models/        consultas a la base de datos con pg
├── routes/        rutas de la API
├── tests/         pruebas con jest y supertest
└── uploads/       imágenes subidas
```

## Endpoints

Las rutas privadas requieren el header `Authorization: Bearer <token>`. Los errores responden `{ error: String }`.

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/usuarios` | Pública |
| POST | `/login` | Pública |
| GET, PUT | `/usuarios/perfil` | Privada |
| PUT | `/usuarios/password` | Privada |
| GET | `/libros` | Pública (filtros: `buscar`, `categoria`, `estado`, `precio_min`, `precio_max`, `orden`, `pagina`) |
| GET | `/libros/:id` | Pública |
| POST | `/libros` | Admin (multipart, campo `imagen`) |
| PUT, DELETE | `/libros/:id` | Admin |
| GET | `/usuarios/publicaciones` | Admin |
| GET, POST | `/favoritos` | Privada |
| DELETE | `/favoritos/:libro_id` | Privada |
| GET, POST | `/carrito` | Privada |
| DELETE | `/carrito/:libro_id` | Privada |
| POST, GET | `/pedidos` | Privada |
| GET | `/pedidos/:id` | Privada |
| GET | `/libros/:id/resenas` | Pública |
| POST | `/libros/:id/resenas` | Privada |
| GET | `/resenas` | Privada |
| PUT, DELETE | `/resenas/:id` | Privada (solo el autor) |
