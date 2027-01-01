# job-tracker-api

API REST desenvolvida para facilitar a organização de quem está buscando uma oportunidade de trabalho, permitindo cadastrar empresas e candidaturas, filtrar por status, consultar o resumo por status, atualizar e remover registros.

## Tecnologias utilizadas

- Node.js
- Express
- PostgreSQL (`pg`)
- dotenv

## Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- [PostgreSQL](https://www.postgresql.org/) instalado e rodando

## Como rodar localmente

1. Faça o clone do repositório e entre na pasta:

   ```bash
   git clone [https://github.com/abelgeronimo/job-tracker-api.git](https://github.com/abelgeronimo/job-tracker-api.git)
   cd job-tracker-api
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie um banco de dados no PostgreSQL e use o `schema.sql` para criar as tabelas `empresa` e `candidaturas`.

4. Crie um arquivo `.env` na raiz do projeto usando o `.env.example` como base e preencha suas credenciais do banco.

5. Execute o servidor:
   ```bash
   node src/server.js
   ```

A API ficará disponível em `http://localhost:3000`.

## Rotas disponíveis

| Método   | Rota                            | Descrição                                                 |
| :------- | :------------------------------ | :-------------------------------------------------------- |
| `GET`    | `/`                             | Verifica se a API está rodando                            |
| `GET`    | `/candidaturas`                 | Visualiza todas as candidaturas cadastradas               |
| `GET`    | `/candidaturas?status=Aplicado` | Verifica as candidaturas de um status específico          |
| `GET`    | `/candidaturas/resumo`          | Exibe de forma sucinta o total de candidaturas por status |
| `POST`   | `/empresa`                      | Cadastra uma empresa pela primeira vez                    |
| `POST`   | `/candidaturas`                 | Cadastra uma nova candidatura                             |
| `PATCH`  | `/candidaturas/:id`             | Altera o status de uma candidatura através de seu ID      |
| `DELETE` | `/candidaturas/:id`             | Exclui uma candidatura pelo ID                            |

## Exemplos de uso (PowerShell)

```powershell
# Cadastrar empresa
Invoke-RestMethod -Uri "http://localhost:3000/empresa" -Method Post -ContentType "application/json" -Body '{"empresa": "Empresa Exemplo"}'

# Cadastrar candidatura
Invoke-RestMethod -Uri "http://localhost:3000/candidaturas" -Method Post -ContentType "application/json" -Body '{"empresa_id": 1, "vaga": "Estágio Node.js", "status": "Aplicado"}'

# Listar todas ou filtrar por status
Invoke-RestMethod -Uri "http://localhost:3000/candidaturas" -Method Get
Invoke-RestMethod -Uri "http://localhost:3000/candidaturas?status=Aplicado" -Method Get

# Resumo por status
Invoke-RestMethod -Uri "http://localhost:3000/candidaturas/resumo" -Method Get

# Atualizar status
Invoke-RestMethod -Uri "http://localhost:3000/candidaturas/1" -Method Patch -ContentType "application/json" -Body '{"n_status": "Entrevista"}'

# Remover candidatura
Invoke-RestMethod -Uri "http://localhost:3000/candidaturas/1" -Method Delete
```
