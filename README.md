# 🌸 Pink Tasks

Uma aplicação web para cadastrar, organizar, acompanhar e gerenciar tarefas do dia a dia.

## 📌 Sobre o projeto

O Pink Tasks é uma aplicação desenvolvida como projeto acadêmico da disciplina de Desenvolvimento Web. Seu objetivo é facilitar a organização das atividades diárias, permitindo que os usuários cadastrem, visualizem, editem, acompanhem e excluam tarefas.

A aplicação possui uma interface moderna, intuitiva e com identidade visual em tons de rosa e branco.

## 🚀 Funcionalidades

- Cadastrar novas tarefas.
- Listar tarefas cadastradas.
- Editar informações das tarefas.
- Excluir tarefas.
- Definir prioridade das atividades.
- Acompanhar o status das tarefas.

## 🛠️ Tecnologias utilizadas

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express

**Banco de dados**
- MySQL
- TiDB Cloud

**Ferramentas e serviços**
- Git e GitHub
- Insomnia
- Visual Studio Code
- Render

## 📂 Estrutura do projeto

```text
Pink-Tasks/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server.js
├── package.json
├── package-lock.json
├── db.sql
├── .gitignore
└── README.md
```

## ⚙️ Como executar o projeto localmente

### 1. Pré-requisitos

- Node.js instalado.
- MySQL instalado e em execução.
- Git instalado (opcional).
  

### 2. Clonar o repositório

```bash
git clone https://github.com/cecilia-fernandesz08/Pink-Tasks.git
```

### 3. Entrar na pasta

```bash
cd Pink-Tasks
```

### 4. Instalar as dependências

```bash
npm install
```

### 5. Configurar o banco de dados

Crie o banco de dados MySQL e a tabela `tarefas`:

```sql
CREATE DATABASE pink_tasks;

USE pink_tasks;

CREATE TABLE tarefas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    descricao VARCHAR(255) NOT NULL,
    prioridade VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL
);
```

### 6. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=pink_tasks
DB_SSL=false
PORT=3000
```

Substitua os valores pelas configurações do seu MySQL local.

Para utilizar o TiDB Cloud, configure as credenciais fornecidas pelo serviço e utilize `DB_SSL=true`.

**Importante:** o arquivo `.env` contém informações confidenciais e não deve ser enviado ao GitHub.

### 7. Iniciar o servidor

```bash
npm run dev
```

### 8. Acessar a aplicação

Abra o navegador e acesse:

```text
http://localhost:3000
```

## ☁️ Hospedagem

O backend da aplicação está hospedado no Render e o banco de dados está hospedado no TiDB Cloud.

**Aplicação online:** https://pink-tasks.onrender.com

**Repositório GitHub:**  
https://github.com/cecilia-fernandesz08/Pink-Tasks

## 🔗 API REST

A aplicação possui as seguintes rotas:

| Método | Rota | Descrição |
|---|---|---|
| GET | /tarefas | Listar tarefas |
| POST | /tarefas | Cadastrar tarefa |
| PUT | /tarefas/:id | Atualizar tarefa |
| DELETE | /tarefas/:id | Excluir tarefa |

## 🔒 Segurança

As credenciais do banco de dados são armazenadas em variáveis de ambiente no arquivo `.env`, que não deve ser enviado ao GitHub.

O arquivo `.gitignore` é utilizado para impedir o envio de arquivos confidenciais e dependências desnecessárias.

## 👩‍💻 Desenvolvedora

**Cecília Fernandes**

Projeto acadêmico desenvolvido para a disciplina de Desenvolvimento Web.
