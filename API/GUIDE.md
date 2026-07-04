### GUIDE

| Method     | Purpose                                | Example                      |
| ---------- | -------------------------------------- | ---------------------------- |
| **POST**   | Create a new resource                  | Create a new user            |
| **PUT**    | Update or replace an existing resource | Update all user information  |
| **PATCH**  | Partially update an existing resource  | Update only the user's email |
| **DELETE** | Delete a resource                      | Delete a user                |
| **GET**    | Retrieve data                          | Get user information         |

### POST (Create)

Request:

```http
POST /users
```

Body:

```json
{
  "name": "Livia",
  "email": "livia@test.com"
}
```

Response:

```http
201 Created
```

---

### PUT (Full Update)

Suppose the user already exists.

Request:

```http
PUT /users/10
```

Body:

```json
{
  "name": "Livia Bonifacio",
  "email": "livia@gmail.com"
}
```

This replaces the existing resource with the new data.

Response:

```http
200 OK
```

---

### PATCH (Partial Update)

Only update the email.

```http
PATCH /users/10
```

Body:

```json
{
  "email": "newemail@gmail.com"
}
```

Only the email changes; the rest of the user remains the same.

---

## Interview question

If they ask:

> **What's the difference between PUT and PATCH?**

A good answer is:

> **PUT replaces the entire resource, while PATCH updates only specific fields of an existing resource.**

---

## Easy way to remember

* **GET** → Read 📖
* **POST** → Create ➕
* **PUT** → Replace 🔄
* **PATCH** → Update part ✏️
* **DELETE** → Remove 🗑️

This question comes up very frequently in QA Automation interviews, especially for senior roles.

Essa é uma das perguntas que **mais aparecem em entrevistas de QA Automation**.

Você precisa conhecer principalmente os **HTTP Status Codes**.

# 2xx — Sucesso ✅

| Código             | Significado      | Quando acontece          |
| ------------------ | ---------------- | ------------------------ |
| **200 OK**         | Sucesso          | GET, PUT, PATCH          |
| **201 Created**    | Recurso criado   | POST                     |
| **202 Accepted**   | Processando      | Processamento assíncrono |
| **204 No Content** | Sucesso sem body | DELETE, PUT              |

Exemplo:

```http
POST /users

↓

201 Created
```

---

# 4xx — Erro do cliente 🚨

O cliente enviou algo errado.

## ⭐ 400 Bad Request

Payload inválido.

Exemplo:

```json
{
"name":123
}
```

Esperava string.

---

## ⭐ 401 Unauthorized

Não autenticado.

Sem token.

```http
Authorization
```

não enviado.

---

## ⭐ 403 Forbidden

Está autenticado.

Mas não tem permissão.

Exemplo:

Usuário comum tentando acessar painel Admin.

---

## ⭐⭐⭐ 404 Not Found

Recurso não existe.

```http
GET /users/99999
```

↓

```http
404
```

---

## ⭐ 405 Method Not Allowed

Método incorreto.

Exemplo:

```http
DELETE /login
```

Mas login aceita apenas POST.

---

## ⭐ 409 Conflict

Muito comum.

Exemplo:

Criar usuário com email já existente.

```text
Email already exists
```

---

## ⭐ 422 Unprocessable Entity

Muito usado hoje.

Dados estão corretos no formato.

Mas violam regra de negócio.

Exemplo

```json
{
"age":-5
}
```

---

# 5xx — Erro do servidor 💥

Esses normalmente indicam bug.

---

## ⭐⭐⭐ 500 Internal Server Error

Erro inesperado.

Muito comum.

---

## ⭐ 502 Bad Gateway

Gateway recebeu resposta inválida.

Muito usado com microservices.

---

## ⭐ 503 Service Unavailable

Servidor indisponível.

---

## ⭐ 504 Gateway Timeout

Outro serviço demorou demais.

---

# O que mais cai

## GET

200

404

401

403

500

---

## POST

201

400

409

422

500

---

## PUT

200

204

400

404

401

---

## DELETE

204

200

404

401

---

# Pergunta clássica

> **How would you test a POST endpoint?**

Você responde:

✅ 201

✅ Body

✅ Headers

✅ Response Time

✅ Required Fields

✅ Invalid Payload

✅ Missing Required Fields

✅ Duplicate Data (409)

✅ Authentication

---

# Outra clássica

> **How would you test a GET endpoint?**

Resposta:

* 200 OK
* Validate response body
* Validate schema
* Validate data types
* Validate response time
* Test invalid ID → 404
* Test without authentication → 401
* Test invalid token → 403

---

# Minha "cola" para entrevistas

| Código  | Quando lembrar            |
| ------- | ------------------------- |
| **200** | GET, PUT, PATCH           |
| **201** | POST (Create)             |
| **202** | Accepted (assíncrono)     |
| **204** | DELETE (sem body)         |
| **400** | Payload inválido          |
| **401** | Sem autenticação          |
| **403** | Sem permissão             |
| **404** | Recurso não encontrado    |
| **405** | Método HTTP não permitido |
| **409** | Conflito (duplicado)      |
| **422** | Regra de negócio inválida |
| **500** | Erro interno do servidor  |
| **503** | Serviço indisponível      |

## 🎯 Para a Solvd

Eu decoraria principalmente estes oito:

**200, 201, 204, 400, 401, 403, 404 e 500.**

São os que aparecem em praticamente todas as entrevistas de QA Automation e você deve saber explicar **quando esperar cada um** e **como testá-los**.
