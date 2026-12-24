// POST /pedidos  (privada)
// Crea el pedido con los libros del carrito y vacía el carrito
response: 201
    {
        id: Number,
        fecha: String,
        total: Number,
        estado: String,
        libros: [
            {
                id: Number,
                titulo: String,
                precio: Number,
            }
        ]
    }

// GET /pedidos  (privada, Mis compras)
response: 200
    [
        {
            id: Number,
            fecha: String,
            total: Number,
            estado: String,
            cantidad_libros: Number,
        }
    ]

// GET /pedidos/:id  (privada)
response: 200
    { ...mismo formato que POST /pedidos }
