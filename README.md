
# 🎬 API de Filmes

Uma API REST para gerenciar filmes, desenvolvida com **Node.js** e **Fastify**.

Essa API permite:

* Criar filmes
* Listar todos os filmes
* Buscar filme por ID
* Atualizar filme
* Deletar filme
* Adicionado JWT de 1H de duração
* Validações de entrada para requsições que precisam de parametros vindos do usuário
* CORS para comunicação entre dominios.

Todas as requisições precisam do token gerado na endpoint 'oauth' para funcionar, com exceção das endpoints 'oauth' e 'register', trazendo mais segurança para a API.

---

# 🚀 Tecnologias utilizadas

* Node.js
* Express
* JavaScript

---

# 📦 Instalação

Clone o repositório:

```bash
git clone https://github.com/yasmink172003/api-de-filmes.git
```

Ou se tiver algum token para clonar em HTTPS:
```bash
git clone https://<token>@github.com/yasmink172003/api-de-filmes.git
```

Entre na pasta do projeto:

```bash
cd api-de-filmes
```

Instale as dependências:

```bash
npm install
```

---

# ▶️ Como rodar o projeto

No terminal, execute:

```bash
node server.js
```
Se tudo estiver certo, a API estará disponível em:
```
http://127.0.0.1:3000
```

---

# 📌 Rotas da API

## 🔹 Criar usuário

**POST** `/register`

Exemplo de Body (JSON):

```json
{
  "username": "yasmin",
  "password": "123456789",
}
```

Resposta de sucesso:

```json
{
    "id": 1,
    "username": "yasmin",
    "password": "$2b$12$5fHAXM..."
}
```

Status
* 201 Created
* 400 Bad Request 

---

## 🔹 OAuth do usuário

**POST** `/oauth`

Exemplo de Body (JSON):

```json
{
  "username": "yasmin",
  "password": "123456789",
}
```

Resposta de sucesso:

```json
{
    "username": "yasmin",
    "token": "eyJhbGciOiJIUzI...",
    "tokenIssuedAt": 1771685542,
    "tokenDuration": 1771689142,
    "tokenIssuedTimestamp": "21/02/2026, 11:52:22",
    "tokenDurationTimestamp": "21/02/2026, 12:52:22"
}
```

Status
* 200 OK!
* 400 Bad Request 

---

## 🔹 Criar filme

**POST** `/filmes`

Exemplo de Body (JSON):

```json
{
  "titulo": "Batman",
  "diretor": "Christopher Nolan",
  "ano": 2008
}
```

Resposta de sucesso:

```json
{
  "id": 1,
  "titulo": "Batman",
  "diretor": "Christopher Nolan",
  "ano": 2008
}
```

Status
* 201 Created
* 400 Bad Request 
* 401 / 403 Unauthorized / Forbidden

---

## 🔹 Listar todos os filmes

**GET** `/filmes`

Resposta:

```json
[
  {
    "id": 1,
    "titulo": "Batman",
    "diretor": "Christopher Nolan",
    "ano": 2008
  }
]
```

Status
* 200 OK!
* 400 Bad Request 
* 401 / 403 Unauthorized / Forbidden

---

## 🔹 Buscar filme por ID

**GET** `/filmes/:id`

Exemplo:

```
GET /filmes/1
```

Status
* 200 OK!
* 400 Bad Request 
* 401 / 403 Unauthorized / Forbidden

---

## 🔹 Atualizar filme

**PUT** `/filmes/:id`

Exemplo:

```json
{
  "titulo": "Batman - O Cavaleiro das Trevas"
}
```

Status
* 200 OK!
* 400 Bad Request 
* 401 / 403 Unauthorized / Forbidden

---

## 🔹 Deletar filme

**DELETE** `/filmes/:id`

Exemplo:

```
DELETE /filmes/1
```

Resposta:

```json
{ 
  "code": 200,
  "message": "Filme deletado com sucesso."
}
```

Status
* 200 OK!
* 400 Bad Request 
* 401 / 403 Unauthorized / Forbidden

---

# 🧠 Sobre o projeto

Este projeto foi desenvolvido para praticar:

* Conceitos de API REST
* CRUD
* Métodos HTTP (GET, POST, PUT, DELETE)
* Status Codes
* Testes com Postman

---

# 👩‍💻 Autora

Yasmin Karolayne

