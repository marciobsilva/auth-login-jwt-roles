# 🔐 Auth Login JWT with Roles (NestJS)

API de autenticação e autorização construída com **NestJS**, utilizando **JWT**, **roles**, e boas práticas de backend para aplicações modernas.

Este projeto foi desenvolvido com foco em **arquitetura limpa**, **segurança** e **padrões utilizados em ambientes reais de produção**.

---

## 🚀 Tecnologias utilizadas

- Node.js
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT (Access + Refresh Token)
- Docker & Docker Compose
- Swagger (OpenAPI)
- Jest

---

## 🎯 Objetivo do projeto

Demonstrar na prática como implementar um **sistema de autenticação e autorização robusto**, incluindo:

- Login seguro com JWT
- Controle de acesso baseado em **roles (RBAC)**
- Proteção de rotas com **Guards**
- Hash seguro de senha
- Estrutura modular seguindo boas práticas do NestJS

Este projeto faz parte do meu **portfólio backend**, com foco em **Node.js + NestJS**.

---

## 🧠 Funcionalidades

- Registro de usuários
- Login com JWT
- Refresh Token
- Hash de senha seguro
- Controle de acesso por roles
- Proteção de rotas
- Validação de dados (DTOs)
- Migrations com Prisma

---

## 🔐 Roles implementadas

- ADMIN
- USER

---

## 📂 Estrutura do projeto

```bash
src/
├── auth/
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.module.ts
│   ├── guards/
│   └── decorators/
├── users/
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── prisma/
│   └── schema.prisma
├── common/
│   ├── guards/
│   ├── interceptors/
│   └── decorators/
└── main.ts
```

---

## ⚙️ Como rodar o projeto

### Pré-requisitos
- Node.js 18+
- Docker e Docker Compose

### Clone o repositório
```bash
git clone https://github.com/marciobsilva/auth-login-jwt-roles.git
cd auth-login-jwt-roles
```

### Configure o ambiente
```bash
cp .env.example .env
```

### Suba os containers
```bash
docker-compose up -d
```

### Rode as migrations
```bash
npx prisma migrate deploy
```

### Inicie a aplicação
```bash
npm run start:dev
```

---

## 📑 Documentação da API (Swagger)

http://localhost:3000/api

---

## 🧪 Testes

```bash
npm run test
```

Testes unitários de casos de uso (registro e login).  
E2E planejado para futura migração para Vitest.

---

## 🔒 Boas práticas de segurança

- Hash seguro de senha
- Tokens JWT com expiração
- Proteção de rotas com Guards
- Separação de responsabilidades
- Uso de variáveis de ambiente

---

## 🛠️ Roadmap

- Rate limiting
- Logs estruturados
- Refresh token com rotação
- Testes de integração
- Deploy público

---

## 👨‍💻 Autor

Márcio Silva  
Desenvolvedor Backend  

GitHub: https://github.com/marciobsilva
