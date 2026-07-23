# ⚡ Monitor de APIs SaaS

> Um sistema full-stack corporativo de monitoramento de APIs em tempo real, desenvolvido para rastrear a disponibilidade (uptime), latência e integridade de serviços externos, com notificações automatizadas via webhook.

---

## 🚀 Demonstração & Arquitetura

O sistema foi arquitetado utilizando padrões modernos de desenvolvimento backend e frontend, garantindo alta performance, segurança e isolamento de dados por tenant (usuário).

* **Backend:** Desenvolvido em **NestJS** (TypeScript) seguindo arquitetura modular, utilizando **Prisma ORM** otimizado com `@prisma/adapter-pg` para alta performance nas consultas ao **PostgreSQL**.
* **Frontend:** Interface rica e totalmente responsiva construída em **HTML5**, **JavaScript Moderno (ES6+)** e estilizada com **Tailwind CSS**.
* **Segurança:** Autenticação de rotas baseada em **JWT (JSON Web Tokens)** e criptografia de senhas com **Bcrypt**.
* **Automação & Integrações:** Serviço de disparo assíncrono de alertas via **Discord Webhooks** integrado ao fluxo de cadastro de novas APIs.

---

## 🛠️ Tecnologias e Ferramentas

* **Linguagem:** TypeScript / JavaScript
* **Framework Backend:** NestJS
* **Banco de Dados & ORM:** PostgreSQL & Prisma ORM
* **Estilização Frontend:** Tailwind CSS
* **Comunicação HTTP & API:** Axios
* **Controle de Versão:** Git & GitHub

---

## ⚙️ Principais Funcionalidades

* 🔐 **Autenticação JWT Robusta:** Rotas protegidas no backend e controle de sessão seguro no front-end com redirecionamento automático em caso de expiração de token (`401 Unauthorized`).
* 📊 **Monitoramento e Cálculo de Uptime:** Sistema que processa o histórico de verificações e calcula dinamicamente a porcentagem de uptime e o tempo de resposta (`responseTime`) de cada API cadastrada.
* 🔔 **Notificações em Tempo Real:** Disparo automático de webhooks personalizados para canais do Discord assim que uma nova API é integrada à plataforma.
* 📱 **Interface Adaptativa (Mobile-First):** Layout limpo, responsivo e adaptado para qualquer tamanho de tela utilizando os utilitários do Tailwind.
* 🗑️ **CRUD Completo e Seguro:** Gerenciamento isolado onde cada usuário visualiza, cadastra e remove apenas as suas próprias APIs monitoradas.

---

## 📂 Estrutura do Projeto

```text
monitor-api-saas/
├── prisma/
│   ├── migrations/         # Migrações do banco de dados
│   └── schema.prisma       # Modelagem de dados (User, ApiMonitor)
├── public/
│   └── index.html          # Dashboard SPA responsivo (Tailwind + JS)
├── src/
│   ├── api/                # Módulo de gerenciamento e monitoramento de APIs
│   ├── auth/               # Módulo de autenticação, JWT e Webhooks
│   ├── app.module.ts       # Módulo raiz da aplicação NestJS
│   └── main.ts             # Ponto de entrada da aplicação backend
├── .gitignore
├── package.json
└── README.md
````
💻 Como Executar Localmente
Pré-requisitos
Node.js instalado na máquina

Instância do PostgreSQL rodando localmente

1. Clonar o repositório
Bash
git clone [https://github.com/k1to7/monitor-api-saas.git](https://github.com/k1to7/monitor-api-saas.git)
cd monitor-api-saas
2. Instalar as dependências
Bash
npm install
3. Configurar o Banco de Dados
Certifique-se de configurar a string de conexão do PostgreSQL no arquivo de configuração do Prisma e execute as migrações:

Bash
npx prisma migrate dev
npx prisma generate
4. Iniciar a aplicação em desenvolvimento
Bash
npm run start:dev
Acesse o sistema no navegador através de: http://localhost:3000

👤 Autor
Desenvolvido por Caio Vinícius Guimarães.
