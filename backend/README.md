# Calculadora Full Stack — Backend

API REST desenvolvida com Python e FastAPI para realizar operações matemáticas, armazenar cálculos em banco de dados e disponibilizar o histórico de operações.

O backend faz parte do projeto Calculadora Full Stack, que integra uma API Python a uma interface web desenvolvida com React e TypeScript.

## Funcionalidades

- Realização de operações matemáticas.
- Suporte a cinco operações: soma, subtração, multiplicação, divisão e porcentagem.
- Validação dos dados recebidos pela API.
- Tratamento de erros, incluindo divisão por zero.
- Persistência dos cálculos em banco de dados.
- Consulta do histórico de operações.
- Identificação de cada cálculo por meio de um ID.
- Registro da data e hora de criação de cada operação.

## Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| Python 3.14 | Linguagem de programação |
| FastAPI | Desenvolvimento da API REST |
| SQLAlchemy | Mapeamento e interação com o banco de dados (ORM) |
| SQLite | Banco de dados para desenvolvimento local |
| PostgreSQL | Banco de dados para produção |
| Psycopg 3 | Driver de conexão com PostgreSQL |
| Pydantic | Validação e estruturação dos dados |
| Poetry | Gerenciamento de dependências e ambiente do projeto |
| Pytest | Testes automatizados |
| HTTPX | Suporte aos testes da API |
| Uvicorn | Servidor ASGI para executar a aplicação |

## Arquitetura do projeto

O backend foi organizado em camadas para separar as responsabilidades e facilitar a manutenção e evolução da aplicação.

```text
backend/
│
├── models/
│   └── ...
│
├── repositories/
│   └── ...
│
├── routers/
│   └── ...
│
├── schemas/
│   └── ...
│
├── services/
│   └── ...
│
├── tests/
│   ├── conftest.py
│   ├── test_api.py
│   └── test_calculation.py
│
├── database.py
├── main.py
├── pyproject.toml
├── poetry.lock
└── README.md
```

### Responsabilidades das camadas

- **Models:** representam as entidades e estruturas persistidas no banco de dados.
- **Schemas:** definem os formatos dos dados de entrada e saída, utilizando Pydantic.
- **Routers:** organizam os endpoints e recebem as requisições HTTP.
- **Services:** concentram as regras de negócio e a lógica das operações matemáticas.
- **Repositories:** organizam o acesso e a manipulação dos dados no banco.
- **Database:** configura a conexão, o mecanismo de banco de dados e as sessões do SQLAlchemy.
- **Tests:** reúnem os testes automatizados da aplicação.

## Operações matemáticas

A API disponibiliza cinco operações:

| Operação | Descrição |
|---|---|
| Soma | Adiciona dois números |
| Subtração | Calcula a diferença entre dois números |
| Multiplicação | Multiplica dois números |
| Divisão | Divide o primeiro número pelo segundo |
| Porcentagem | Calcula o percentual indicado por `numero2` sobre `numero1`, utilizando a fórmula `numero1 x numero2 / 100` |

A divisão por zero é tratada pela aplicação, retornando um erro HTTP 400 (Bad Request).

## Endpoints

A API disponibiliza os seguintes endpoints:

| Método | Endpoint | Descrição | Resposta |
|---|---|---|---|
| GET | `/home` | Rota inicial da API | 200 |
| POST | `/calculations/` | Realiza e registra um cálculo | 201 |
| GET | `/calculations/` | Consulta o histórico de cálculos | 200 |

### Criar um cálculo

**POST** `/calculations/`

Exemplo de requisição:

```json
{
  "numero1": 100,
  "numero2": 4,
  "operacao": "divisao"
}
```

Exemplo de resposta:

```json
{
  "id": 1,
  "numero1": 100,
  "numero2": 4,
  "operacao": "divisao",
  "resultado": 25,
  "data_criacao": "2026-12-01T18:27:32.988785"
}
```

### Consultar o histórico

**GET** `/calculations/`

Retorna a lista de cálculos registrados no banco de dados, incluindo seus identificadores, números utilizados, operação, resultado e data de criação.

## Banco de dados

A aplicação utiliza SQLAlchemy para gerenciar a comunicação com o banco de dados.

Foram preparados dois ambientes:

- **Desenvolvimento:** SQLite, com armazenamento local no arquivo `calculadora.db`.
- **Produção:** PostgreSQL, utilizando o serviço Neon.

A conexão é configurada por meio da variável de ambiente `DATABASE_URL`.

Quando essa variável não está definida, a aplicação utiliza o SQLite local como padrão.

O driver Psycopg 3 permite a conexão com PostgreSQL, enquanto a configuração de `connect_args` é aplicada somente quando o banco utilizado é SQLite.

## Executar localmente

### Pré-requisitos

- Python 3.14 ou compatível com a versão definida no projeto.
- Poetry instalado.

### 1. Acessar a pasta do backend

```bash
cd backend
```

### 2. Instalar as dependências

```bash
poetry install
```

### 3. Iniciar a aplicação

```bash
poetry run uvicorn main:app --reload
```

A API estará disponível em:

```text
http://127.0.0.1:8000
```

### 4. Acessar a documentação interativa

O FastAPI disponibiliza documentação automática dos endpoints:

- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## Testes automatizados

O projeto possui testes para validar as regras de negócio e o comportamento dos endpoints da API.

Para executar os testes, utilize:

```bash
poetry run python -m pytest -v
```

### Cobertura dos testes

- Criação de cálculos pela API.
- Consulta do histórico.
- Tratamento de divisão por zero na API.
- Validação da divisão por zero na lógica de negócio.
- Soma.
- Subtração.
- Multiplicação.
- Divisão.
- Porcentagem.

**Resultado atual: 9 testes aprovados.**

## Integração contínua (CI)

O projeto utiliza GitHub Actions para automatizar verificações a cada atualização do repositório.

O workflow executa:

- Testes automatizados do backend.
- Testes automatizados do frontend.
- Verificação de código com ESLint.
- Build de produção do frontend.

Essa automação ajuda a identificar problemas antes da publicação de novas alterações.

## Deploy

O projeto está sendo preparado para publicação utilizando:

- **Render:** hospedagem do backend FastAPI.
- **Neon:** banco de dados PostgreSQL gerenciado.

As configurações de produção utilizam variáveis de ambiente para manter os dados de conexão fora do código-fonte.

---

## 👩🏻‍💻 Autora

Desenvolvido por Isabelle Landini

