# Calculadora Full Stack — Frontend

Interface web desenvolvida com React e TypeScript para realizar operações matemáticas, interagir com uma API REST e consultar o histórico de cálculos armazenados em banco de dados.

O frontend faz parte do projeto Calculadora Full Stack, integrado a um backend desenvolvido com Python e FastAPI.

## Funcionalidades

- Interface interativa de calculadora.
- Realização de operações matemáticas: soma, subtração, multiplicação, divisão e porcentagem.
- Teclado virtual para entrada dos valores e operações.
- Suporte a comandos pelo teclado físico.
- Exibição da expressão matemática e do resultado no visor.
- Tratamento de operações inválidas, incluindo divisão por zero.
- Consulta do histórico de cálculos integrado à API.
- Organização do histórico por data.
- Seleção de cálculos anteriores para recuperar seus valores no visor.
- Interface responsiva para diferentes tamanhos de tela.

## Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| React 19 | Construção da interface por componentes |
| TypeScript | Tipagem estática e maior segurança no desenvolvimento |
| Vite 8 | Ferramenta de desenvolvimento e build |
| CSS3 | Estilização e responsividade da interface |
| Lucide React | Ícones da interface |
| Vitest | Testes automatizados |
| React Testing Library | Testes dos componentes React |
| User Event | Simulação de interações do usuário nos testes |
| JSDOM | Simulação do ambiente do navegador durante os testes |
| ESLint | Análise estática e padronização do código |

## Estrutura do projeto

O frontend foi organizado para separar os componentes visuais, a lógica da calculadora, a comunicação com a API, os tipos e os estilos.

```text
frontend/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Display.tsx
│   │   ├── Keyboard.tsx
│   │   ├── HistoryPanel.tsx
│   │   └── *.test.tsx
│   │
│   ├── hooks/
│   │   └── useCalculator.ts
│   │
│   ├── services/
│   │   └── api.ts
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── layout.css
│   │   ├── calculator.css
│   │   ├── display.css
│   │   ├── keyboard.css
│   │   └── history.css
│   │
│   ├── test/
│   │   └── setup.ts
│   │
│   ├── types/
│   │   └── calculator.ts
│   │
│   ├── utils/
│   │   ├── calculator.ts
│   │   └── calculator.test.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── .env.example
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

### Responsabilidades das pastas e arquivos

- **Components:** reúnem os componentes visuais reutilizáveis, como visor, teclado e painel de histórico.
- **Hooks:** concentram a lógica e o gerenciamento dos estados da calculadora.
- **Services:** centralizam a comunicação HTTP com a API backend.
- **Styles:** organizam os estilos CSS por responsabilidade.
- **Test:** contém as configurações necessárias para os testes automatizados.
- **Types:** define as interfaces e os tipos utilizados na aplicação e na integração com a API.
- **Utils:** reúne funções auxiliares, como as operações matemáticas e a formatação dos resultados.
- **App.tsx:** organiza a estrutura principal da interface e os componentes da aplicação.

## Integração com o backend

O frontend se comunica com a API REST desenvolvida com Python e FastAPI por meio da API Fetch do JavaScript.

A comunicação é centralizada em `src/services/api.ts`, responsável por:

- Enviar requisições para criar cálculos.
- Consultar o histórico de operações.
- Converter os operadores da interface para o formato esperado pela API.
- Tratar respostas e erros HTTP.

### Endpoints utilizados

| Método | Endpoint | Utilização |
|---|---|---|
| POST | `/calculations/` | Envia e registra um cálculo |
| GET | `/calculations/` | Recupera o histórico de cálculos |

A aplicação utiliza a variável de ambiente `VITE_API_URL` para definir o endereço da API.

## Configuração do ambiente

O endereço da API é configurado por variável de ambiente, permitindo utilizar diferentes endereços nos ambientes de desenvolvimento e produção.

Arquivo `.env.example`:

```env
VITE_API_URL=
```

Para executar localmente, crie um arquivo `.env` na pasta `frontend` e configure:

```env
VITE_API_URL=http://localhost:8000
```

Em produção, a variável deve receber a URL pública do backend.

## Executar localmente

### Pré-requisitos

- Node.js 22 ou compatível.
- npm.

### 1. Acessar a pasta do frontend

```bash
cd frontend
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar a variável de ambiente

Crie o arquivo `.env` com o endereço local do backend:

```env
VITE_API_URL=http://localhost:8000
```

### 4. Iniciar a aplicação

```bash
npm run dev
```

A aplicação estará disponível no endereço informado pelo Vite, normalmente:

```text
http://localhost:5173
```

Para utilizar todas as funcionalidades integradas, o backend também deverá estar em execução.

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Executa a verificação de tipos e gera o build de produção |
| `npm run preview` | Permite visualizar localmente o build de produção |
| `npm run lint` | Executa a análise estática do código |
| `npm test` | Executa os testes em modo interativo |
| `npm run test:run` | Executa os testes uma vez |

## Testes automatizados

O frontend utiliza Vitest e React Testing Library para verificar o comportamento dos componentes e das funções da aplicação.

Para executar os testes:

```bash
npm run test:run
```

### Cobertura dos testes

- Renderização do visor.
- Interações com o teclado da calculadora.
- Exibição e seleção de cálculos no histórico.
- Comportamento das operações matemáticas.
- Formatação dos resultados.

**Resultado atual: 23 testes aprovados.**

## Qualidade e build

O projeto utiliza ESLint para verificar possíveis problemas no código.

Para executar a análise:

```bash
npm run lint
```

Para gerar a versão de produção:

```bash
npm run build
```

O processo de build executa a verificação de tipos do TypeScript e gera os arquivos otimizados na pasta `dist/`.

## Responsividade

A interface foi desenvolvida para se adaptar a diferentes resoluções de tela.

Foram realizados testes nos seguintes tamanhos:

- 320px
- 375px
- 768px
- 1024px
- 1440px

Os testes verificaram a adaptação dos componentes, a visualização dos resultados e o comportamento do histórico, evitando rolagem horizontal indesejada.

## Integração contínua (CI)

O projeto utiliza GitHub Actions para automatizar verificações a cada atualização do repositório.

O workflow executa:

- Testes automatizados do backend.
- Testes automatizados do frontend.
- Verificação de código com ESLint.
- Build de produção do frontend.

Essa automação ajuda a identificar problemas antes da publicação de novas alterações.

## Deploy

O projeto utiliza os seguintes serviços para publicação:

- **Render:** hospedagem da aplicação frontend e da API backend.
- **Neon:** banco de dados PostgreSQL gerenciado utilizado pelo backend.

O frontend é preparado para publicação como um site estático, utilizando os arquivos gerados pelo Vite na pasta `dist/`.

A URL pública do backend é configurada por meio da variável de ambiente `VITE_API_URL`.

---

## 👩🏻‍💻 Autora

Desenvolvido por Isabelle Landini