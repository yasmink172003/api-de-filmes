const express = require('express');
//“Ei computador, traga a ferramenta chamada Express.”
const app = express();
//Aqui você cria o seu servidor.

app.use(express.json());
//Isso ensina o servidor a entender mensagens em formato JSON.

// "Banco de dados" em memória
let filmes = [];
let idAtual = 1;
//Uma lista vazia chamada filmes
//Um número para dar ID para cada filme

// CREATE - Criar novo filme
app.post('/filmes', (req, res) => {
    const { titulo, diretor, ano } = req.body;
//Aqui você pega as informações que a pessoa enviou.

    const novoFilme = {
        id: idAtual++,
        titulo,
        diretor,
        ano
    };//Você cria um novo filme, Dá um número único (id) e Guarda as informações

    filmes.push(novoFilme);//Coloca o filme dentro da lista.
    res.status(201).json(novoFilme);
})//“Filme criado com sucesso!”O número 201 significa: Criado.


// READ - Listar todos
app.get('/filmes', (req, res) => {
    res.json(filmes);
});//Quando alguém pede /filmes: Mostra todos os filmes da lista.

// READ - Buscar por ID
app.get('/filmes/:id', (req, res) => {
    //A pessoa pode pedir um número específico.

    const id = parseInt(req.params.id);
    //Transforma o ID em número.

    const filme = filmes.find(f => f.id === id);
//Procura na lista o filme com aquele número.
    if (!filme) {
        return res.status(404).json({ mensagem: "Filme não encontrado" });
    }//404 significa: Não encontrado.

    res.json(filme);
});//Mostra o filme.

// UPDATE - Atualizar filme
app.put('/filmes/:id', (req, res) => {
    //Se alguém quiser atualizar um filme.

    const id = parseInt(req.params.id);
    const { titulo, diretor, ano } = req.body;

    const filme = filmes.find(f => f.id === id);

    if (!filme) {
        return res.status(404).json({ mensagem: "Filme não encontrado" });
    }

    filme.titulo = titulo ?? filme.titulo;
    filme.diretor = diretor ?? filme.diretor;
    filme.ano = ano ?? filme.ano;
    //Se a pessoa mandou um novo título, atualiza, Se não mandou, mantém o antigo

    res.json(filme);
});

// DELETE - Remover filme
app.delete('/filmes/:id', (req, res) => {
    //Se alguém quiser apagar um filme.

    const id = parseInt(req.params.id);

    const index = filmes.findIndex(f => f.id === id);

    if (index === -1) {
        return res.status(404).json({ mensagem: "Filme não encontrado" });
    }

    filmes.splice(index, 1);
//Remove o filme da lista.

    res.json({ mensagem: "Filme deletado com sucesso" });
});//Responde dizendo que apagou.

// Servidor
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});//Isso liga o servidor na porta 3000.
//É como dizer: “Locadora aberta na porta 3000!”