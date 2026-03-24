const express = require('express');
const app = express();

app.use(express.json());

let usuarios = [];

// Get
app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

// post
app.post('/usuarios', (req, res) => {
    const usuario = req.body;
    usuarios.push(usuario);
    res.status(201).json(usuario);
});

app.listen(3000, () =>{
    console.log('API rodando na porta 3000')
});