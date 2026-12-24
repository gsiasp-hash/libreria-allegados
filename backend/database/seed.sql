INSERT INTO libros (titulo, autor, descripcion, precio, categoria, estado, editorial, anio, usuario_id) VALUES
('Cien años de soledad', 'Gabriel García Márquez', 'La historia de la familia Buendía en Macondo. Ejemplar con la tapa algo gastada y las páginas en buen estado, sin subrayados.', 6000, 'Novela', 'Buen estado', 'Sudamericana', 1967, 1),
('Rayuela', 'Julio Cortázar', 'Una novela que se puede leer en más de un orden. Tiene una dedicatoria en la primera página.', 5500, 'Novela', 'Con detalles', 'Alfaguara', 1963, 1),
('Veinte poemas de amor y una canción desesperada', 'Pablo Neruda', 'El libro de poemas más leído de Neruda. Edición de bolsillo casi sin uso.', 3500, 'Poesía', 'Como nuevo', 'Pehuén', 1924, 1),
('La casa de los espíritus', 'Isabel Allende', 'Cuatro generaciones de la familia Trueba. Lomo con marcas de lectura.', 5000, 'Novela', 'Buen estado', 'Plaza & Janés', 1982, 1),
('Ficciones', 'Jorge Luis Borges', 'Cuentos fundamentales de Borges. Algunas páginas con notas a lápiz.', 4500, 'Cuento', 'Con detalles', 'Emecé', 1944, 1),
('Sapiens', 'Yuval Noah Harari', 'Una breve historia de la humanidad. Ejemplar como nuevo.', 9000, 'Ciencia y divulgación', 'Como nuevo', 'Debate', 2014, 1),
('El principito', 'Antoine de Saint-Exupéry', 'Clásico infantil ilustrado. Tapa dura en buen estado.', 3000, 'Infantil y juvenil', 'Buen estado', 'Salamandra', 1943, 1),
('Desolación', 'Gabriela Mistral', 'Primer libro de poemas de Gabriela Mistral. Páginas amarillas por el tiempo.', 4000, 'Poesía', 'Con detalles', 'Universitaria', 1922, 1),
('Historia de Chile', 'Gabriel Salazar', 'Tomo de historia social de Chile. Sin subrayados.', 8000, 'Historia', 'Buen estado', 'LOM', 1999, 1),
('Papelucho', 'Marcela Paz', 'El diario de Papelucho. Ideal para lectores que empiezan.', 2500, 'Infantil y juvenil', 'Buen estado', 'Universitaria', 1947, 1),
('Breve historia del tiempo', 'Stephen Hawking', 'Del big bang a los agujeros negros. Ejemplar casi sin uso.', 7000, 'Ciencia y divulgación', 'Como nuevo', 'Crítica', 1988, 1),
('El túnel', 'Ernesto Sabato', 'Novela breve sobre Juan Pablo Castel. Tapa con una pequeña rotura.', 3500, 'Novela', 'Con detalles', 'Seix Barral', 1948, 1),
('Cuentos de la selva', 'Horacio Quiroga', 'Cuentos para niños ambientados en la selva de Misiones.', 3000, 'Cuento', 'Buen estado', 'Zig-Zag', 1918, 1),
('Las venas abiertas de América Latina', 'Eduardo Galeano', 'Ensayo histórico sobre América Latina. Con subrayados en algunos capítulos.', 6500, 'Historia', 'Con detalles', 'Siglo XXI', 1971, 1);

INSERT INTO resenas (usuario_id, libro_id, estrellas, comentario, fecha) VALUES
(2, 1, 5, 'Llegó tal cual lo describían. Muy buen precio.', '2026-11-02 12:00'),
(2, 3, 5, 'Parece nuevo. Lo recomiendo.', '2026-12-01 12:00');

INSERT INTO pedidos (usuario_id, fecha, total, estado) VALUES (2, '2026-11-28 12:00', 3500, 'Entregado');
INSERT INTO detalle_pedidos (pedido_id, libro_id, precio) VALUES (1, 12, 3500);
UPDATE libros SET vendido = true WHERE id = 12;
