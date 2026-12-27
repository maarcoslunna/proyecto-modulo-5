const express = require('express');
const User = require('./user');

const app = express();

// Middleware para leer JSON en el body de las peticiones
app.use(express.json());

// Endpoint GET /api/hello: devuelve un mensaje de saludo
app.get('/api/hello', (req, res) => {
  res.status(200).json({ message: 'Hello World' });
});

// Endpoint POST /api/echo: devuelve el mismo mensaje enviado en el cuerpo
app.post('/api/echo', (req, res) => {
  const { message } = req.body;
  res.status(200).json({ message });
});

// Endpoint POST /api/users: crea un nuevo usuario en MongoDB
app.post('/api/users', async (req, res) => {
  const { name, email } = req.body;
  try {
    const user = new User({ name, email });
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Endpoint GET /api/users: obtiene todos los usuarios guardados
app.get('/api/users', async (req, res) => {
  const users = await User.find();
  res.status(200).json(users);
});

// Endpoint GET /api/greeting: implementado mediante TDD
app.get('/api/greeting', (req, res) => {
  res.status(200).send('Greeting');
});

module.exports = app;