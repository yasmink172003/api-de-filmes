
# 🎬 API de Filmes

Uma API REST simples para gerenciar filmes, desenvolvida com **Node.js** e **Express**.

Essa API permite:

* Criar filmes
* Listar todos os filmes
* Buscar filme por ID
* Atualizar filme
* Deletar filme

---

# 🚀 Tecnologias utilizadas

* Node.js
* Express
* JavaScript

---

# 📦 Instalação

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/api-filmes.git
```

Entre na pasta do projeto:

```bash
cd api-filmes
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

Se tudo estiver certo, aparecerá:

```
Servidor rodando na porta 3000
```

A API estará disponível em:

```
http://localhost:3000
```

---

# 📌 Rotas da API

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

Status: `201 Created`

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

Status: `200 OK`

---

## 🔹 Buscar filme por ID

**GET** `/filmes/:id`

Exemplo:

```
GET /filmes/1
```

Status:

* `200 OK` (se encontrar)
* `404 Not Found` (se não existir)

---

## 🔹 Atualizar filme

**PUT** `/filmes/:id`

Exemplo:

```json
{
  "titulo": "Batman - O Cavaleiro das Trevas"
}
```

Status:

* `200 OK`
* `404 Not Found`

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
  "mensagem": "Filme deletado com sucesso"
}
```

Status:

* `200 OK`
* `404 Not Found`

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

