// Rutas privadas: header Authorization: Bearer <token>
// Errores: { error: String }

// POST /usuarios  (registro)
request:
    payload: {
        nombre: String,
        email: String,
        password: String,
    }
response: 201
    {
        id: Number,
        nombre: String,
        email: String,
        rol: String,        // "cliente"
    }

// POST /login
request:
    payload: {
        email: String,
        password: String,
    }
response: 200
    {
        token: String,
        usuario: {
            id: Number,
            nombre: String,
            email: String,
            rol: String,    // "cliente" | "admin"
            foto: String,
        }
    }

// GET /usuarios/perfil  (privada)
response: 200
    {
        id: Number,
        nombre: String,
        email: String,
        rol: String,
        telefono: String,
        direccion: String,
        foto: String,
    }

// PUT /usuarios/perfil  (privada, multipart/form-data)
request:
    payload: {
        nombre: String,
        email: String,
        telefono: String,
        direccion: String,
        foto: File,         // opcional
    }
response: 200
    { ...mismo formato que GET /usuarios/perfil }

// PUT /usuarios/password  (privada)
request:
    payload: {
        password_actual: String,
        password_nueva: String,
    }
response: 200
    { mensaje: String }
