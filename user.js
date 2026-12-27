const mongoose = require('mongoose');

// Definimos el esquema del usuario con nombre y correo obligatorios
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true }
});

// Creamos y exportamos el modelo User
const User = mongoose.model('User', userSchema);

module.exports = User;