const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const app = express();

const SECRET = 'CH4V3-B3333333M-S3GUR4';

app.use(express.json());

// "Banco de dados" em memória
let filmes = [];
let idAtual = 1;
let usuarios = [];

// Middleware - Verificando token no header

const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) return res.status(401).json({ mensagem: 'Não autorizado' });

        const decoded = jwt.verify(token, SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({ mensagem: 'Token inválido' });
    }
};

// Autenticação - Registro e login de usuários

app.post('/register', (req, res) => {
    const { email, password } = req.body;
    if(!email || !password) return res.status(400).json({ mensagem: 'Preencha todos os campos' });
    if(usuarios.find(obj => obj.email === email)) return res.status(400).json({ mensagem: 'Email já registrado' });
    const newUser = {
        id: uuidv4(),
        email: email,
        password: bcrypt.hashSync(password)
    }
    usuarios.push(newUser);
    return res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!' });   
});

app.post('/login', (req, res) => {
        const { email, password } = req.body;
        if(!email || !password) return res.status(400).json({ mensagem: 'Preencha todos os campos' });
        const user = usuarios.find(obj => obj.email === email);
        if(!user) return res.status(404).json({ mensagem: 'Usuário ou senha incorretos' });
        if(!bcrypt.compareSync(password, user.password)) return res.status(404).json({ mensagem: 'Usuário ou senha incorretos' });
        const token = jwt.sign(user, SECRET, { expiresIn: '1h' });
        return res.status(200).json({ mensagem: 'Usuário logado com sucesso!', token });
});

// Endpoints para filmes
app.post('/filmes', authMiddleware, (req, res) => {
    const { titulo, diretor, ano } = req.body;
    const novoFilme = {
        id: idAtual++,
        titulo,
        diretor,
        ano
    };

    filmes.push(novoFilme);
    res.status(201).json(novoFilme);
})

app.get('/filmes', authMiddleware, (req, res) => {
    res.json(filmes);
});

app.get('/filmes/:id', authMiddleware, (req, res) => {
    const id = parseInt(req.params.id);

    const filme = filmes.find(f => f.id === id);
    if (!filme) { return res.status(404).json({ mensagem: "Filme não encontrado" }); }

    res.json(filme);
});

app.put('/filmes/:id', authMiddleware, (req, res) => {

    const id = parseInt(req.params.id);
    const { titulo, diretor, ano } = req.body;

    const filme = filmes.find(f => f.id === id);

    if (!filme) {
        return res.status(404).json({ mensagem: "Filme não encontrado" });
    }

    filme.titulo = titulo ?? filme.titulo;
    filme.diretor = diretor ?? filme.diretor;
    filme.ano = ano ?? filme.ano;

    res.json(filme);
});

app.delete('/filmes/:id', authMiddleware, (req, res) => {
    const id = parseInt(req.params.id);

    const index = filmes.findIndex(f => f.id === id);

    if (index === -1) {
        return res.status(404).json({ mensagem: "Filme não encontrado" });
    }

    filmes.splice(index, 1);

    res.json({ mensagem: "Filme deletado com sucesso" });
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});