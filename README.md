# E-commerce API (MVC) — TypeScript + Express + TypeORM + MySQL

Projeto didático para aula: CRUD completo + relacionamentos com TypeORM + DTO + .env + MVC.

## ✅ Pré-requisitos
- Node.js 18+ (recomendado)
- MySQL 8+
- VSCode

## 🚀 Como rodar
1) Instale dependências:
```bash
npm install
```

2) Crie o banco no MySQL:
```sql
CREATE DATABASE ecommerce;
```

3) Ajuste o `.env` se necessário.

## 3.1)  Gera o migration

```bah
npm run migration:generate
```
Agora será criado um arquivo dentro de:

src/migrations


Mas o banco ainda está vazio.

Rodar migration (AGORA cria tabela)
```bash

npm run migration:run
```
4) Rode:
```bash
npm run dev
```

A API ficará em:
- http://localhost:3000

## 📚 Rotas

### Clientes
- GET /clientes
- GET /clientes/:id
- POST /clientes
- PUT /clientes/:id
- DELETE /clientes/:id

### Produtos
- GET /produtos
- GET /produtos/:id
- POST /produtos
- PUT /produtos/:id
- DELETE /produtos/:id

### Pedidos
- GET /pedidos
- GET /pedidos/:id
- POST /pedidos
- PATCH /pedidos/:id/status
- DELETE /pedidos/:id

## 🧪 Exemplos de JSON

### Criar cliente (POST /clientes)
```json
{ "nome":"Ana", "email":"ana@email.com", "telefone":"51999999999", "senha":"123456" }
```

### Criar produto (POST /produtos)
```json
{ "sku":"SKU-001", "nome":"Mouse Gamer", "preco":199.90, "ativo": true }
```

### Criar pedido (POST /pedidos)
```json
{
  "clienteId": 1,
  "itens": [
    { "produtoId": 1, "quantidade": 2 }
  ]
}
```

### Atualizar status (PATCH /pedidos/1/status)
```json
{ "status": "pago" }
```


Agora sim:

<img width="299" height="148" alt="image" src="https://github.com/user-attachments/assets/852d628c-dd47-4053-9467-f9e2cb4bb118" />



