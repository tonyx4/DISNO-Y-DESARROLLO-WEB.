// ==========================================
// 1. IMPORTACIÓN DE MÓDULOS
// ==========================================
// Importamos Express para la creación del servidor y las rutas
const express = require("express");
// Importamos la configuración de la base de datos (Mongoose) desde el archivo config.js
const mongoose = require("./config"); 
// Importamos el modelo de Usuario que define la estructura en MongoDB desde model.js
const Usuario = require("./model");  

// ==========================================
// 2. CONFIGURACIÓN DEL SERVIDOR
// ==========================================
const app = express();
const port = 3005; // Definimos el puerto donde correrá nuestro servicio

// Middleware para que el servidor pueda interpretar datos en formato JSON
app.use(express.json());
// Middleware para procesar datos enviados desde formularios HTML (URL-encoded)
app.use(express.urlencoded({ extended: true }));

// ==========================================
// 3. DEFINICIÓN DE RUTAS (ENDPOINTS)
// ==========================================

// Ruta principal (GET /): Se encarga de mostrar el formulario de inicio de sesión
app.get("/", (req, res) => {
    // Enviamos el archivo index.html que contiene la interfaz gráfica
    res.sendFile(__dirname + "/index.html");
});

// Ruta de Autenticación (POST /login): Valida las credenciales del usuario
app.post("/login", async (req, res) => {
    // Obtenemos el nombre de usuario y contraseña desde el cuerpo de la petición (req.body)
    const { username, password } = req.body;

    try {
        // Buscamos en la base de datos un documento que coincida con el usuario y la clave
        const usuarioEncontrado = await Usuario.findOne({ 
            username: username, 
            password: password 
        });

        // Verificamos si el usuario fue hallado
        if (usuarioEncontrado) {
            // Respuesta en caso de éxito: coincidencia total de datos
            res.send(`<h1>Autenticación satisfactoria</h1><h1>Bienvenido ${username}</h1><a href="/">Volver</a>`);
        } else {
            // Respuesta en caso de error: los datos no existen o son incorrectos
            res.send('<h1>Error en la autenticación</h1><a href="/">Intentar de nuevo</a>');
        }
    } catch (error) {
        // Manejo de errores técnicos en el servidor o la conexión
        console.error("Error en la consulta:", error);
        res.status(500).send("Error interno del servidor");
    }
});

// ==========================================
// 4. ARRANQUE DEL SERVICIO
// ==========================================
// Iniciamos el servidor para que escuche las peticiones en el puerto configurado
app.listen(port, () => {
    console.log(`Servidor corriendo exitosamente en http://localhost:${port}`);
});