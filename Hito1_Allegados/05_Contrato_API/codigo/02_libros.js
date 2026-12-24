// GET /libros  (pública)
// query: ?buscar=&categoria=&estado=&precio_min=&precio_max=&orden=&pagina=
response: 200
    {
        total: Number,
        pagina: Number,
        libros: [
            {
                id: Number,
                titulo: String,
                autor: String,
                precio: Number,
                estado: String,
                imagen: String,
                disponible: Boolean,
            }
        ]
    }

// GET /libros/:id  (pública)
response: 200
    {
        id: Number,
        titulo: String,
        autor: String,
        descripcion: String,
        precio: Number,
        categoria: String,
        estado: String,
        editorial: String,
        anio: Number,
        imagen: String,
        disponible: Boolean,
        promedio_estrellas: Number,
        total_resenas: Number,
    }

// POST /libros  (privada, solo admin, multipart/form-data)
request:
    payload: {
        titulo: String,
        autor: String,
        descripcion: String,
        precio: Number,
        categoria: String,
        estado: String,
        editorial: String,
        anio: Number,
        imagen: File,
    }
response: 201
    { ...mismo formato que GET /libros/:id }

// PUT /libros/:id  (privada, solo admin, multipart/form-data)
request:
    payload: { ...mismos campos que POST /libros, imagen opcional }
response: 200
    { ...mismo formato que GET /libros/:id }

// DELETE /libros/:id  (privada, solo admin)
response: 200
    { mensaje: String }

// GET /usuarios/publicaciones  (privada, solo admin)
response: 200
    [
        {
            id: Number,
            titulo: String,
            autor: String,
            precio: Number,
            estado: String,
            imagen: String,
            disponible: Boolean,
        }
    ]
