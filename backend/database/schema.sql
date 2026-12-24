DROP TABLE IF EXISTS detalle_pedidos, pedidos, resenas, carrito, favoritos, libros, usuarios;

CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(60) NOT NULL,
  rol VARCHAR(10) NOT NULL DEFAULT 'cliente',
  telefono VARCHAR(20),
  direccion VARCHAR(255),
  foto VARCHAR(255)
);

CREATE TABLE libros (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  autor VARCHAR(100) NOT NULL,
  descripcion TEXT NOT NULL,
  precio INT NOT NULL CHECK (precio > 0),
  categoria VARCHAR(50) NOT NULL,
  estado VARCHAR(20) NOT NULL,
  editorial VARCHAR(100),
  anio INT,
  imagen VARCHAR(255),
  usuario_id INT NOT NULL REFERENCES usuarios(id),
  vendido BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE favoritos (
  id SERIAL PRIMARY KEY,
  usuario_id INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  libro_id INT NOT NULL REFERENCES libros(id) ON DELETE CASCADE,
  UNIQUE (usuario_id, libro_id)
);

CREATE TABLE carrito (
  id SERIAL PRIMARY KEY,
  usuario_id INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  libro_id INT NOT NULL REFERENCES libros(id) ON DELETE CASCADE,
  UNIQUE (usuario_id, libro_id)
);

CREATE TABLE resenas (
  id SERIAL PRIMARY KEY,
  usuario_id INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  libro_id INT NOT NULL REFERENCES libros(id) ON DELETE CASCADE,
  estrellas INT NOT NULL CHECK (estrellas BETWEEN 1 AND 5),
  comentario TEXT NOT NULL,
  fecha TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE (usuario_id, libro_id)
);

CREATE TABLE pedidos (
  id SERIAL PRIMARY KEY,
  usuario_id INT NOT NULL REFERENCES usuarios(id),
  fecha TIMESTAMP NOT NULL DEFAULT NOW(),
  total INT NOT NULL,
  estado VARCHAR(20) NOT NULL DEFAULT 'Pagado'
);

CREATE TABLE detalle_pedidos (
  id SERIAL PRIMARY KEY,
  pedido_id INT NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
  libro_id INT NOT NULL REFERENCES libros(id),
  precio INT NOT NULL
);
