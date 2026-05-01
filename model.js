// Importamos la conexión que configuramos en config.js
const mongoose = require('./config');

// Definimos el esquema del usuario (la estructura de los datos)
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true // No permite dos usuarios con el mismo nombre
    },
    password: {
        type: String,
        required: true
    }
});

// Creamos el modelo a partir del esquema
const User = mongoose.model('User', userSchema);

// Exportamos el modelo para poder usarlo en app.js
module.exports = User;