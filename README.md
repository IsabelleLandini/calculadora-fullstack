# 🧮 Calculadora Full Stack

Aplicação web de calculadora desenvolvida para praticar e integrar tecnologias de desenvolvimento frontend e backend. O projeto realiza operações matemáticas, armazena os cálculos em banco de dados e disponibiliza um histórico de operações.

A aplicação conta com uma API REST desenvolvida em Python e FastAPI, integrada a uma interface web construída com React e TypeScript.

## Demonstração

**[Acessar Calculadora Online](https://calculadora-fullstack-x1bg.onrender.com)**

**[Documentação Interativa da API (Swagger)](https://calculadora-fullstack.onrender.com/docs)**

## Funcionalidades

- Realização de operações matemáticas.
- Soma, subtração, multiplicação, divisão e porcentagem.
- Histórico de cálculos armazenado em banco de dados.
- Integração entre frontend e backend por meio de API REST.
- Interface responsiva para diferentes tamanhos de tela.
- Suporte à interação por teclado.
- Validação de operações e tratamento de erros.

## Tecnologias

### Backend
- Python
- FastAPI
- SQLAlchemy
- Pydantic
- PostgreSQL
- SQLite
- Pytest

### Frontend
- React
- TypeScript
- Vite
- Vitest
- React Testing Library
- CSS

### Ferramentas e infraestrutura
- Git e GitHub
- GitHub Actions (CI)
- Render
- Neon PostgreSQL

## 📂 Estrutura do Projeto

```text
calculadora-fullstack/
├── backend/
│   ├── main.py
│   ├── models/
│   ├── repositories/
│   ├── routers/
│   ├── schemas/
│   ├── services/
│   ├── tests/
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── types/
│   │   └── utils/
│   ├── tests/
│   └── README.md
│
└── README.md
```

## 📚 Documentação

Para conhecer melhor cada parte do projeto:

- [Backend — API REST com FastAPI](backend/README.md)
- [Frontend — Interface com React e TypeScript](frontend/README.md)

Cada documentação apresenta sua arquitetura, tecnologias, instalação, execução e testes.

## Testes e Qualidade

O projeto possui testes automatizados para validar o funcionamento da aplicação.

- Backend: testes com Pytest.
- Frontend: testes com Vitest e React Testing Library.
- CI: execução automatizada de testes, lint e build por meio do GitHub Actions.

## ☁️ Deploy

A aplicação está publicada e integrada em ambiente de produção.

- Frontend: Render Static Site.
- Backend: Render Web Service.
- Banco de dados: PostgreSQL hospedado no Neon.

## 👩🏻‍💻 Autoria

Desenvolvido por **Isabelle Landini** 

