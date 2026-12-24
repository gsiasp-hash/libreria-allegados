# Librería Allegados · Frontend

Aplicación cliente de la Librería Allegados, hecha con React y Vite.

## Tecnologías

- React + Vite
- React Router DOM
- Context API
- Axios
- Tailwind CSS

## Instalación

```bash
npm install
cp .env.example .env
npm run dev
```

## Usuarios de prueba

Contraseña de ambos: `12345678`

- Cliente: `cliente@allegados.cl`
- Administrador: `admin@allegados.cl`

## Estructura

```
src/
├── components/   componentes reutilizables (Navbar, BookCard, FormularioLibro, RutaPrivada…)
├── config/       cliente Axios para la API REST
├── context/      estado global: sesión, libros, carrito y favoritos
├── data/         datos de ejemplo con el formato del contrato de la API
├── hooks/        hooks para usar cada contexto
├── utils/        formato de precios y fechas
└── views/        una vista por ruta
```

## Rutas

| Ruta | Acceso |
|---|---|
| `/`, `/tienda`, `/libros/:id`, `/registro`, `/login` | Pública |
| `/carrito`, `/perfil/favoritos`, `/perfil/compras`, `/perfil/resenas` | Cliente |
| `/perfil/publicar`, `/perfil/publicaciones`, `/perfil/publicaciones/:id/editar` | Administrador |
| `/perfil` | Cliente y administrador |
