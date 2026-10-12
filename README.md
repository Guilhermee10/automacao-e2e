# automacao-e2e: testes E2E do Hub de Leitura (Cypress)

Teste de ponta a ponta do app **Hub de Leitura**: cria uma conta na tela de cadastro e, em seguida,
faz **login com os mesmos dados** cadastrados.

## Pré-requisitos
- Node.js LTS
- O app **Hub de Leitura rodando em `http://localhost:3000`** (suba o app antes de rodar os testes)

## Como executar

1. Suba o Hub de Leitura em um terminal (deixe rodando).
2. Em outro terminal, na pasta deste projeto:

```bash
npm install
```

3. Rode os testes:

```bash
npm run cy:run    # modo headless, roda tudo no terminal
npm run cy:open   # modo interativo (escolha E2E e o navegador)
```

Se o app estiver em outra porta, informe a URL (PowerShell):

```powershell
$env:BASE_URL="http://localhost:4000"
npm run cy:run
```

## Estrutura

```
cypress/
├── e2e/
│   └── teste.e2e.cy.js          # cenário: cadastro + login com os mesmos dados
├── fixtures/
│   └── usuario.json             # nome, telefone e senha usados no cadastro
└── support/
    ├── page-objects/
    │   ├── register.page.js     # seletores e ações da tela de cadastro
    │   └── login.page.js        # seletores e ações da tela de login
    ├── commands.js
    └── e2e.js
cypress.config.js                # baseUrl do app
```

## O que o teste faz
1. Gera um e-mail único (`e2e.<timestamp>@teste.com`) para o cadastro não conflitar entre execuções.
2. Abre `register.html`, preenche o formulário, aceita os termos e cadastra.
3. Valida que a API respondeu 200/201 ao cadastro.
4. Abre `login.html` e entra com o **mesmo e-mail e senha**.
5. Valida que o login retornou 200, que a URL é o dashboard e que o nome cadastrado aparece na tela.

## Boas práticas aplicadas
- **Page Object Model**: seletores e ações das telas ficam fora do spec.
- **Fixture** para dados fixos; dado único gerado em tempo de execução.
- **`cy.intercept` como espião** (`cy.wait('@alias')`) para validar a resposta da API sem depender só da interface.
- **`baseUrl`** configurável por variável de ambiente.

## Tecnologias
- [Cypress](https://www.cypress.io/)
