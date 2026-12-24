// GET /libros/:id/resenas  (pública)
response: 200
    [
        {
            id: Number,
            estrellas: Number,      // 1 a 5
            comentario: String,
            fecha: String,
            usuario: {
                nombre: String,
                foto: String,
            }
        }
    ]

// POST /libros/:id/resenas  (privada, una por libro)
request:
    payload: {
        estrellas: Number,
        comentario: String,
    }
response: 201
    {
        id: Number,
        estrellas: Number,
        comentario: String,
        fecha: String,
    }

// GET /resenas  (privada, Mis reseñas)
response: 200
    [
        {
            id: Number,
            estrellas: Number,
            comentario: String,
            fecha: String,
            libro: {
                id: Number,
                titulo: String,
                imagen: String,
            }
        }
    ]

// PUT /resenas/:id  (privada, solo el autor)
request:
    payload: {
        estrellas: Number,
        comentario: String,
    }
response: 200
    { ...mismo formato que POST /libros/:id/resenas }

// DELETE /resenas/:id  (privada, solo el autor)
response: 200
    { mensaje: String }
