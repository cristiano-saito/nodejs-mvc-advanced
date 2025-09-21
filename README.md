# Servidor Express com PostgreSQL e Sequelize

Um servidor completo criado com Express.js, PostgreSQL e Sequelize ORM para estudos e desenvolvimento. Inclui validação com Yup, relacionamentos entre entidades e sistema de migrações.

## 🚀 Como executar

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite as variáveis conforme necessário
nano .env
```

### 3. Iniciar o banco de dados PostgreSQL
```bash
# Iniciar PostgreSQL e pgAdmin com Docker Compose
docker-compose up -d

# Verificar se os containers estão rodando
docker-compose ps
```

### 4. Executar migrações do banco
```bash
# Executar migrações do Sequelize
npm run db:migrate

# (Opcional) Executar seeds para dados de exemplo
npm run db:seed
```

### 5. Executar o servidor
```bash
# Modo desenvolvimento (com nodemon)
npm run dev

# Modo produção
npm start
```

### 6. Acessar os serviços
- **Servidor Express**: `http://localhost:3000`
- **pgAdmin**: `http://localhost:8080`
- **PostgreSQL**: `localhost:5432`

## 📋 Rotas disponíveis

### GET /
- **Descrição**: Página inicial
- **Resposta**: Informações básicas do servidor

## 👥 **USERS (Usuários)**

### GET /users
- **Descrição**: Listar todos os usuários
- **Resposta**: Array com todos os usuários do banco

### GET /users/:id
- **Descrição**: Buscar usuário por ID
- **Parâmetros**: `id` (number)
- **Exemplo**: `GET /users/1`

### POST /users
- **Descrição**: Criar novo usuário
- **Body**:
  ```json
  {
    "name": "Nome do usuário",
    "email": "email@exemplo.com",
    "password": "senha123"
  }
  ```

### PUT /users/:id
- **Descrição**: Atualizar usuário
- **Parâmetros**: `id` (number)
- **Body**:
  ```json
  {
    "name": "Novo nome",
    "email": "novo@email.com",
    "password": "novaSenha123"
  }
  ```

### DELETE /users/:id
- **Descrição**: Deletar usuário
- **Parâmetros**: `id` (number)

## 📦 **PRODUCTS (Produtos)**

### GET /products
- **Descrição**: Listar todos os produtos
- **Resposta**: Array com todos os produtos do banco

### GET /products/:id
- **Descrição**: Buscar produto por ID
- **Parâmetros**: `id` (number)
- **Exemplo**: `GET /products/1`

### POST /products
- **Descrição**: Criar novo produto
- **Body**:
  ```json
  {
    "name": "Nome do produto",
    "description": "Descrição do produto",
    "value": 99.90,
    "customerId": 1
  }
  ```

### PUT /products/:id
- **Descrição**: Atualizar produto
- **Parâmetros**: `id` (number)
- **Body**:
  ```json
  {
    "name": "Novo nome",
    "description": "Nova descrição",
    "value": 149.90,
    "customerId": 2
  }
  ```

### DELETE /products/:id
- **Descrição**: Deletar produto
- **Parâmetros**: `id` (number)

## 👤 **CUSTOMERS (Clientes)**

### GET /customers
- **Descrição**: Listar todos os clientes
- **Resposta**: Array com todos os clientes do banco

### GET /customers/:id
- **Descrição**: Buscar cliente por ID
- **Parâmetros**: `id` (number)
- **Exemplo**: `GET /customers/1`

### POST /customers
- **Descrição**: Criar novo cliente
- **Body**:
  ```json
  {
    "name": "Nome do cliente",
    "email": "cliente@email.com",
    "status": "active"
  }
  ```

### PUT /customers/:id
- **Descrição**: Atualizar cliente
- **Parâmetros**: `id` (number)
- **Body**:
  ```json
  {
    "name": "Novo nome",
    "email": "novo@email.com",
    "status": "inactive"
  }
  ```

### DELETE /customers/:id
- **Descrição**: Deletar cliente
- **Parâmetros**: `id` (number)

## 📞 **CONTACTS (Contatos)**

### GET /contacts
- **Descrição**: Listar todos os contatos
- **Resposta**: Array com todos os contatos do banco

### GET /contacts/:id
- **Descrição**: Buscar contato por ID
- **Parâmetros**: `id` (number)
- **Exemplo**: `GET /contacts/1`

### POST /contacts
- **Descrição**: Criar novo contato
- **Body**:
  ```json
  {
    "name": "Nome do contato",
    "email": "contato@email.com",
    "status": "active",
    "customerId": 1
  }
  ```

### PUT /contacts/:id
- **Descrição**: Atualizar contato
- **Parâmetros**: `id` (number)
- **Body**:
  ```json
  {
    "name": "Novo nome",
    "email": "novo@email.com",
    "status": "inactive",
    "customerId": 2
  }
  ```

### DELETE /contacts/:id
- **Descrição**: Deletar contato
- **Parâmetros**: `id` (number)

## 🛠️ Tecnologias utilizadas

- **Node.js**: Runtime JavaScript
- **Express.js**: Framework web para Node.js
- **PostgreSQL**: Banco de dados relacional
- **Sequelize**: ORM para Node.js
- **Docker**: Containerização do banco de dados
- **pgAdmin**: Interface web para gerenciar PostgreSQL
- **Nodemon**: Ferramenta de desenvolvimento para reinicialização automática
- **dotenv**: Gerenciamento de variáveis de ambiente
- **Yup**: Biblioteca de validação de schemas
- **bcryptjs**: Biblioteca para hash de senhas
- **ESLint**: Linter para JavaScript
- **Prettier**: Formatador de código

## 📁 Estrutura do projeto

```
├── src/                        # Código fonte da aplicação
│   ├── app/                    # Lógica da aplicação
│   │   ├── controlers/         # Controladores (rotas)
│   │   │   ├── usersController.js
│   │   │   ├── productsController.js
│   │   │   ├── customersController.js
│   │   │   └── contactsController.js
│   │   ├── services/           # Serviços (lógica de negócio)
│   │   │   ├── usersService.js
│   │   │   ├── productsService.js
│   │   │   ├── customerService.js
│   │   │   └── contactService.js
│   │   ├── models/             # Modelos do Sequelize
│   │   │   ├── userModel.js
│   │   │   ├── productModel.js
│   │   │   ├── customerModel.js
│   │   │   └── contactModel.js
│   │   ├── database/           # Migrações e seeds
│   │   │   ├── migrations/     # Migrações do Sequelize
│   │   │   └── seeds/          # Seeds do Sequelize
│   │   └── middleware/         # Middlewares
│   │       └── validation.js   # Validação com Yup
│   ├── config/                 # Configurações
│   │   └── database.js         # Configuração do Sequelize
│   ├── app.js                  # Configuração do Express
│   ├── routes.js               # Definição das rotas
│   └── server.js               # Inicialização do servidor
├── .env.example                # Exemplo de variáveis de ambiente
├── .gitignore                  # Arquivos ignorados pelo Git
├── .sequelizerc                # Configuração do Sequelize CLI
├── docker-compose.yml          # Configuração do Docker para PostgreSQL
├── package.json                # Configurações e dependências
└── README.md                   # Documentação do projeto
```

## 🔧 Configurações

- **Porta do servidor**: 3000 (padrão) ou definida pela variável de ambiente `PORT`
- **Porta do PostgreSQL**: 5432 (padrão) ou definida pela variável `POSTGRES_PORT`
- **Porta do pgAdmin**: 8080 (padrão) ou definida pela variável `PGADMIN_PORT`
- **JSON**: Parsing automático de requisições JSON
- **URL-encoded**: Suporte a dados codificados em URL
- **Validação**: Middleware de validação com Yup em todas as rotas POST/PUT
- **Relacionamentos**: Customer ↔ Product e Customer ↔ Contact
- **Hash de senhas**: bcryptjs com salt rounds 10

## 📝 Exemplos de uso

### Comandos Docker

```bash
# Iniciar os containers
docker-compose up -d

# Parar os containers
docker-compose down

# Ver logs dos containers
docker-compose logs -f

# Parar e remover volumes (CUIDADO: apaga dados)
docker-compose down -v
```

### Comandos Sequelize

```bash
# Executar migrações
npm run db:migrate

# Executar seeds
npm run db:seed

# Resetar banco (desfazer todas as migrações e executar novamente)
npm run db:reset

# Verificar status das migrações
npx sequelize-cli db:migrate:status
```

### Testando com curl

```bash
# Página inicial
curl http://localhost:3000

# ========== USERS ==========
# Listar todos os usuários
curl http://localhost:3000/users

# Buscar usuário por ID
curl http://localhost:3000/users/1

# Criar usuário
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "João Silva", "email": "joao@exemplo.com", "password": "senha123"}'

# Atualizar usuário
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "João Santos", "email": "joao.santos@exemplo.com", "password": "novaSenha123"}'

# Deletar usuário
curl -X DELETE http://localhost:3000/users/1

# ========== PRODUCTS ==========
# Listar todos os produtos
curl http://localhost:3000/products

# Buscar produto por ID
curl http://localhost:3000/products/1

# Criar produto
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Smartphone", "description": "Smartphone Android", "value": 899.90, "customerId": 1}'

# Atualizar produto
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Smartphone Pro", "description": "Smartphone Android Pro", "value": 1299.90, "customerId": 2}'

# Deletar produto
curl -X DELETE http://localhost:3000/products/1

# ========== CUSTOMERS ==========
# Listar todos os clientes
curl http://localhost:3000/customers

# Buscar cliente por ID
curl http://localhost:3000/customers/1

# Criar cliente
curl -X POST http://localhost:3000/customers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Maria Silva",
    "email": "maria@email.com",
    "status": "active"
  }'

# Atualizar cliente
curl -X PUT http://localhost:3000/customers/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Maria Santos",
    "email": "maria.santos@email.com",
    "status": "inactive"
  }'

# Deletar cliente
curl -X DELETE http://localhost:3000/customers/1

# ========== CONTACTS ==========
# Listar todos os contatos
curl http://localhost:3000/contacts

# Buscar contato por ID
curl http://localhost:3000/contacts/1

# Criar contato
curl -X POST http://localhost:3000/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Contato",
    "email": "joao.contato@email.com",
    "status": "active",
    "customerId": 1
  }'

# Atualizar contato
curl -X PUT http://localhost:3000/contacts/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva Contato",
    "email": "joao.silva@email.com",
    "status": "inactive",
    "customerId": 2
  }'

# Deletar contato
curl -X DELETE http://localhost:3000/contacts/1
```

### Acessando o pgAdmin

1. Acesse: `http://localhost:8080`
2. **Email**: `admin@admin.com`
3. **Senha**: `admin123`
4. Para conectar ao PostgreSQL:
   - **Host**: `postgres`
   - **Port**: `5432`
   - **Database**: `express_db`
   - **Username**: `postgres`
   - **Password**: `postgres123`

## 🗄️ **Banco de Dados**

### Tabelas disponíveis:

#### **users** (Usuários)
- `id` (INTEGER, PRIMARY KEY, AUTO_INCREMENT)
- `name` (VARCHAR, NOT NULL)
- `email` (VARCHAR, UNIQUE, NOT NULL)
- `password` (VARCHAR, NOT NULL)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

#### **customers** (Clientes)
- `id` (INTEGER, PRIMARY KEY, AUTO_INCREMENT)
- `name` (VARCHAR, NOT NULL)
- `email` (VARCHAR, UNIQUE, NOT NULL)
- `status` (ENUM: 'active', 'inactive', DEFAULT 'active')
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

#### **products** (Produtos)
- `id` (INTEGER, PRIMARY KEY, AUTO_INCREMENT)
- `name` (VARCHAR, NOT NULL)
- `description` (VARCHAR)
- `value` (DECIMAL(10,2))
- `customer_id` (INTEGER, FOREIGN KEY → customers.id)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

#### **contacts** (Contatos)
- `id` (INTEGER, PRIMARY KEY, AUTO_INCREMENT)
- `name` (VARCHAR)
- `email` (VARCHAR, UNIQUE)
- `status` (ENUM: 'active', 'inactive', DEFAULT 'active')
- `customer_id` (INTEGER, FOREIGN KEY → customers.id)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Relacionamentos:
- **Customer** → **Product** (1:N) - Um cliente pode ter vários produtos
- **Customer** → **Contact** (1:N) - Um cliente pode ter vários contatos

### Validações:
- **Yup** é usado para validar todos os dados de entrada
- **Foreign Keys** garantem integridade referencial
- **Hash de senhas** com bcryptjs
- **Campos obrigatórios** são validados tanto no frontend quanto no backend

### Dados de exemplo:
O banco é inicializado automaticamente com dados de exemplo em todas as tabelas para facilitar os testes.

## 🔧 **Desenvolvimento**

### Scripts disponíveis:
```bash
# Desenvolvimento
npm run dev          # Inicia o servidor com nodemon
npm start            # Inicia o servidor em produção

# Linting
npm run lint         # Verifica problemas de código
npm run lint:fix     # Corrige problemas automaticamente

# Banco de dados
npm run db:migrate   # Executa migrações
npm run db:seed      # Executa seeds
npm run db:reset     # Reseta o banco (desfaz e refaz migrações)
```

### Validação com Yup:
O projeto usa Yup para validação de dados. Exemplos de validação:

```javascript
// Usuário
{
  "name": "string (2-100 caracteres, obrigatório)",
  "email": "email válido (obrigatório)",
  "password": "string (mínimo 6 caracteres, obrigatório)"
}

// Produto
{
  "name": "string (2-100 caracteres, obrigatório)",
  "description": "string (máximo 500 caracteres, opcional)",
  "value": "number positivo (opcional)",
  "customerId": "number inteiro positivo (opcional)"
}

// Cliente
{
  "name": "string (2-100 caracteres, obrigatório)",
  "email": "email válido (obrigatório)",
  "status": "enum ('active' ou 'inactive', padrão: 'active')"
}

// Contato
{
  "name": "string (2-100 caracteres, opcional)",
  "email": "email válido (opcional)",
  "status": "enum ('active' ou 'inactive', padrão: 'active')",
  "customerId": "number inteiro positivo (obrigatório)"
}
```

### Respostas de erro:
```json
{
  "error": "Erro de validação",
  "message": "Dados inválidos fornecidos",
  "details": [
    {
      "field": "name",
      "message": "Nome é obrigatório",
      "value": ""
    }
  ],
  "status": "VALIDATION_ERROR"
}
```
