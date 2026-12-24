// GET /favoritos  (privada)
response: 200
    [
        {
            id: Number,         // id del libro
            titulo: String,
            autor: String,
            precio: Number,
            estado: String,
            imagen: String,
            disponible: Boolean,
        }
    ]

// POST /favoritos  (privada)
request:
    payload: {
        libro_id: Number,
    }
response: 201
    { mensaje: String }

// DELETE /favoritos/:libro_id  (privada)
response: 200
    { mensaje: String }

// GET /carrito  (privada)
response: 200
    {
        libros: [
            {
                id: Number,     // id del libro
                titulo: String,
                autor: String,
                precio: Number,
                estado: String,
                imagen: String,
            }
        ],
        total: Number,
    }

// POST /carrito  (privada)
request:
    payload: {
        libro_id: Number,
    }
response: 201
    { mensaje: String }

// DELETE /carrito/:libro_id  (privada)
response: 200
    { mensaje: String }
