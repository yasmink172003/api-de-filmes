/**
 * API Rest para realização de um CRUD, voltado para uma plataforma de filmes.
 * 
 * O objetivo é entregar, de forma rápida e eficiente, um catálogo de filmes e formas de controle para os títulos hospedados.
 * 
 * Projeto original: @yasmink172003
 * Colab: @Codedbytes
 */

// Fastify é destinado para APIs focadas em performance, baixa latência de resposta, e escalabilidade.
// Já vem com interpretador de JSON nativo, então podemos deixar o código um pouco mais "clean".
// Deixei o fastify com logs em false, mas para desenvolvimento, deixar ele em true te dá logs do que esta acontecendo, erros e alertas.
const fastify = require('fastify')({ logger: false });
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Secret para o JWT
// Se estiver usando .env, pode usar .env
const jwtSecret = "S3NH@-S3CR3T@"
fastify.register(require('@fastify/jwt'), { secret: jwtSecret });

// Configurando o CORS para utilizar em produção.
// O CORS é como um agente de segurança dentre duas plataformas, permitindo a comunicação entre si.
fastify.register(require('@fastify/cors'), { 
  origin: (origin, cb) => {
    // Em produção a gente deve utilizar o hostname do site que que queremos permitir.
    // const hostname = new URL(origin).hostname;
    // if(hostname === "meu-app.com"){
    //   cb(null, true)
    //   return
    // }
    cb(null, true)
    return

    // Bloqueia a requisição
    // é feito em conjunto com o IF de cima. Caso ele nao entre na host permitida ele da erro de CORS
    //cb(new Error("Não permitido pelo CORS"), false)
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
});

// "Banco de dados" em memória.
// Faz a criação de uma array fixa com um contador para IDs, simulando um PK em tabelas SQL.
// Aqui não tem importância ser CONST para um array, até porque, ela vai continuar sendo uma array sempre.
const filmes = [];
const users = [];
let idAtual = 1;
let idUserAtual = 1;


/**
 * Responsável por decorar o decodificador do JWT presente de forma oficial e simplificada no fastify.
 */
fastify.decorate("authenticate", async function(req, rep) {
    //Faz a validação do token de forma automática.
    //Ele já faz a leitura do 'Bearer' de forma automática também.
    try {
        await req.jwtVerify();
    }
    catch (err) {
        //O fastify já retorna 401/403 se o token for inválido ou ausente.
        rep.send(err);
    }
});


/**
 * Responsável por realizar o cadastro de usuários no sistema, para no futuro, ser gerado um token JWT para utilziar a API.
 * Endpoint: Register
 * Method: POST
 * Respostas: 201 Created! - 400 BAD REQUEST
 */
fastify.post('/register', async (req, rep) => {
    const { username, password } = req.body;

    //Verificando se realmente foi fornecido um body para a requisição
    //Isso faz com que o usuário realmente suba um body para a requisição.
    //O próprio fastify faz essa sanitização, mas usando express, isso é necessário.
    if(!req.body || !username || !password) {
        return rep.code(400).send({
            error: 400,
            message: "O usuário deve colocar um corpo com as informações necessárias para realizar a requisição."
        });
    }

    // Criando uma hash para a senha passada
    const hashed = await bcrypt.hash(password, 12);

    // Criando o usuário
    const novoUsuario = { id: idUserAtual++, username, password: hashed };

    //Em casos onde temos banco de dados, devemos colocar tudo dentro de um try/catch
    //Mas se tratando de uma array interna com itens que tem dados certeiros, não precisamos dele.

    //Coloca o filme dentro da lista.
    users.push(novoUsuario);
    return rep.code(201).send(novoUsuario);
});


/**
 * Responsável por realizar o cadastro de usuários no sistema, para no futuro, ser gerado um token JWT para utilziar a API.
 * Endpoint: Register
 * Method: POST
 * Respostas: 200 OK! - 400 BAD REQUEST
 */
fastify.post('/oauth', async (req, rep) => {
    const { username, password } = req.body;

    //Verificando se realmente foi fornecido um body para a requisição
    //Isso faz com que o usuário realmente suba um body para a requisição.
    //O próprio fastify faz essa sanitização, mas usando express, isso é necessário.
    if(!req.body || !username || !password) {
        return rep.code(400).send({
            error: 400,
            message: "O usuário deve colocar um corpo com as informações necessárias para realizar a requisição."
        });
    }

    // Pegando o usuário que requisitou o login.
    const user = users.find(u => u.username === username);

    //Verificando a hash e seguindo com o oauth caso esteja correto
    await bcrypt.compare(password, user.password).then(() => {
        //Gerando um token de 1hora de duração para segurança.
        const token = jwt.sign({username, id: user.id}, jwtSecret, {expiresIn: '1h'});
        const tokenIssuedAt = jwt.verify(token, jwtSecret).iat;
        const tokenDuration = jwt.verify(token, jwtSecret).exp;

        //Devolvendo o token para o usuário utilizar nas Endpoints.
        //Aqui eu deixei o mais detalhado possivel para o usuário ter dados de quando termina seu acesso a API.
        return rep.code(200).send({
            username,
            token,
            tokenIssuedAt,
            tokenDuration,
            tokenIssuedTimestamp: new Date(tokenIssuedAt * 1000).toLocaleString("pt-BR"),
            tokenDurationTimestamp: new Date(tokenDuration * 1000).toLocaleString("pt-BR")
        });
    });
});


/**
 * Responsável por adicionar um novo filme ao catálogo. Caso seja adicionado com sucesso, mostra os dados do novo filme no catálogo.
 * Endpoint: Filmes
 * Method: POST
 * Respostas: 201 Created! - 400 BAD REQUEST
 */
fastify.post('/filmes', { preHandler: [fastify.authenticate] }, async (req, rep) => {
    // Aqui você pega as informações que a pessoa enviou.
    const { titulo, diretor, ano } = req.body;

    //Verificando se realmente foi fornecido um body para a requisição
    //Isso faz com que o usuário realmente suba um body para a requisição.
    //O próprio fastify faz essa sanitização, mas usando express, isso é necessário.
    if(!req.body || !titulo || !diretor || !ano) {
        return rep.code(400).send({
            error: 400,
            message: "O usuário deve colocar um corpo com as informações necessárias para realizar a requisição."
        });
    }
    
    //Você cria um novo filme, Dá um número único (id) e Guarda as informações
    const novoFilme = { id: idAtual++, titulo, diretor, ano };

    //Em casos onde temos banco de dados, devemos colocar tudo dentro de um try/catch
    //Mas se tratando de uma array interna com itens que tem dados certeiros, não precisamos dele.

    //Coloca o filme dentro da lista.
    filmes.push(novoFilme);
    return rep.code(201).send(novoFilme);
});


/**
 * Responsável por listar o catálogo de filmes da plataforma.
 * Endpoint: Filmes
 * Method: GET
 * Resposta: 200 OK!
 */
fastify.get('/filmes', { preHandler: [fastify.authenticate] }, (req, rep) => { 
    // Verificando se realmente existe um catálogo para mostrar.
    if(filmes.length > 0) return rep.code(200).send(filmes); 
    else return rep.code(200).send({
        code: 200,
        message: "Não existe nenhum catálogo a ser mostrado.",
        content: filmes
    });
});


/**
 * Realiza a busca por filmes passando um ID para a requisição.
 * Endpoint: Filmes/:id
 * Method: GET
 * Respostas: 200 OK! - 400 BAD REQUEST
 */
fastify.get('/filmes/:id', { preHandler: [fastify.authenticate] }, (req, rep) => {
    //A pessoa pode pedir um número específico como ID do filme.
    // Aqui vamos sanitizar o que vem do usuário para garantir que ele não coloque alguma string maliciosa.
    // Seria útil em caso de uso de banco de dados, mas vamos deixar a boa prática aqui.
    const id = parseInt(req.params.id);

    //Verificando se realmente tem algum ID na requisição ou se é um número de ID válido.
    if(!req.params.id || isNaN(id)) {
        return rep.code(400).send({
            error: 400,
            message: "O ID fornecido pelo usuário não era um número ou não foi passado corretamente para a requisição."
        });
    }
    
    //Procura na lista o filme com aquele número de ID.
    const filme = filmes.find(f => f.id === id);
    if (filme) return rep.code(200).send(filme);
    else return rep.code(200).send({
        code: 200,
        message: "Filme não encontrado no catálogo de filmes.",
        content: null
    });
});


/**
 * Realiza a atualização de um filme em específico, fornecendo o ID dele no catálogo.
 * Endpoint: Filmes/:id
 * Method: PUT
 * Respostas: 200 OK! - 400 BAD REQUEST
 */
fastify.put('/filmes/:id', { preHandler: [fastify.authenticate] }, (req, rep) => {
    //Aqui também vamos sanitizar o que o usuário manda. 
    const id = parseInt(req.params.id);
    const { titulo, diretor, ano } = req.body;

    //Verificando se realmente tem algum ID na requisição ou se é um número de ID válido.
    if(!req.params.id || isNaN(id)) {
        return rep.code(400).send({
            error: 400,
            message: "O ID fornecido pelo usuário não era um número ou não foi passado corretamente para a requisição."
        });
    }

    //Verificando se realmente foi fornecido um body para a requisição.
    //O próprio fastify faz essa sanitização, mas usando express, isso é necessário.
    if(!req.body || !titulo || !diretor || !ano) {
        return rep.code(400).send({
            error: 400,
            message: "O usuário deve colocar um corpo com as informações necessárias para realizar a requisição."
        });
    }

    //Procura na lista o filme com aquele número de ID.
    const filme = filmes.find(f => f.id === id);
    if (!filme) return rep.status(200).json({ 
        code: 200,
        message: "Filme não encontrado no catálogo para realizar a atualização.",
        content: null
    });

    //Se a pessoa mandou um novo título, atualiza, Se não mandou, mantém o antigo
    filme.titulo = titulo ?? filme.titulo;
    filme.diretor = diretor ?? filme.diretor;
    filme.ano = ano ?? filme.ano;
    return rep.code(200).send(filme);
});

// DELETE - Remover filme
/**
 * Responsável por deletar um filme do catálogo de filmes.
 * Endpoint: Filmes/:id
 * Method: DELETE
 * Respostas: 200 OK! 400 BAD REQUEST
 */
fastify.delete('/filmes/:id', { preHandler: [fastify.authenticate] }, (req, rep) => {
    //Aqui também vamos sanitizar o que o usuário manda. 
    const id = parseInt(req.params.id);

    //Verificando se realmente tem algum ID na requisição ou se é um número de ID válido.
    if(!req.params.id || isNaN(id)) {
        return rep.code(400).send({
            error: 400,
            message: "O ID fornecido pelo usuário não era um número ou não foi passado corretamente para a requisição."
        });
    }

    // Verifica se o index do filme existe, ou seja, se ele está no catálogo, e remove da lista se estiver.
    const index = filmes.findIndex(f => f.id === id);
    if (index !== -1) {
        filmes.splice(index, 1);
        return rep.json({ 
            code: 200,
            message: "Filme deletado com sucesso."
        });
    }
    else rep.status(200).json({ 
        code: 200,
        message: "Filme não encontrado no catálogo de filmes.",
        content: null
    });
});

// Servidor
/**
 * Responsável por inicializar o servidor.
 * É como dizer: “Locadora aberta na porta 3000!”
 */
const start = async () => {
  try {
    // liga o server
    await fastify.listen({ port: 3000, host: '127.0.0.1' })
  } 
  catch (err) {
    // Mostra o que deu de errado e mata o processo.
    console.error(err);
    process.exit(1);
  }
}
start();