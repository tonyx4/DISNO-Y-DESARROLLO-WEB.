// Importamos la librería mongoose para conectarnos a MongoDB
const mongoose = require('mongoose');

// Definimos la ruta de la base de datos (usaremos una base de datos local llamada 'registroDB')
const dbURI = 'mongodb://127.0.0.1:27017/registroDB';

// Función para conectar a la base de datos
mongoose.connect(dbURI)
    .then(() => console.log('Conexión a MongoDB exitosa'))
    .catch((err) => console.error('Error al conectar a MongoDB:', err));

// Exportamos mongoose para usar esta conexión en otros archivos
module.exports = mongoose;