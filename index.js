const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API REST funcionando en Render 🚀');
});

app.get('/api/usuarios', (req, res) => {
    res.json([{ id: 1, nombre: 'Ana' }, { id: 2, nombre: 'Juan' }]);
});

app.post('/api/usuarios', (req, res) => {
    const nuevoUsuario = req.body;
    res.status(201).json({ mensaje: 'Usuario creado', usuario: nuevoUsuario });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
}); 
