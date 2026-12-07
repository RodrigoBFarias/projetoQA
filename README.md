# Suíte E2E Cypress — UniDiasTech

Projeto de automação E2E com Cypress e Mocha para o desafio técnico UniDiasTech. A aplicação escolhida é o SauceDemo.

## Aplicação alvo

- **Nome:** SauceDemo
- **URL:** <https://www.saucedemo.com>
- **Usuário de teste:** `standard_user`
- **Senha de teste:** `secret_sauce`
- **Integrantes considerados:** 1
- **Cobertura mínima:** 5 testes (`it`)

## Estrutura do projeto

```text
cypress/
  e2e/
    carrinho.cy.js
    login.cy.js
  fixtures/
    users.json
  support/
    commands.js
    e2e.js
cypress.config.js
package.json
README.md
```

## Regras de negócio

### Login

1. Credenciais válidas devem autenticar o usuário e abrir o inventário.
2. Credenciais inválidas devem impedir o acesso e apresentar uma mensagem de erro.

### Carrinho de compras

1. Após a autenticação, o inventário deve apresentar produtos disponíveis.
2. Um produto pode ser adicionado ao carrinho; o indicador do carrinho deve refletir a quantidade e a ação deve mudar para remoção.
3. Um produto adicionado pode ser removido; ele deixa de aparecer no carrinho e o indicador de quantidade desaparece quando o carrinho fica vazio.

## Casos de teste

| Funcionalidade | Cenário (`it`) | Resultado esperado |
| --- | --- | --- |
| Login | Permite entrar com credenciais válidas | A URL contém `/inventory.html` e o inventário está visível. |
| Login | Bloqueia o acesso com senha inválida e informa o erro | A mensagem de credenciais inválidas aparece e o usuário permanece na tela de login. |
| Carrinho | Exibe produtos disponíveis no inventário | Há produtos no inventário e Sauce Labs Backpack está visível. |
| Carrinho | Adiciona um produto ao carrinho e atualiza o indicador | O indicador mostra `1` e a ação de remover o produto aparece. |
| Carrinho | Remove um produto do carrinho | O produto deixa de aparecer e o indicador do carrinho desaparece. |

Cada cenário é independente. Os testes de carrinho fazem login na preparação de cada `it`; os dados de autenticação ficam em fixture. A suíte usa exclusivamente `describe`, `context` e `it` como blocos de teste do Mocha. Não usa Cucumber/Gherkin nem esperas fixas (`cy.wait(ms)`). A sincronização ocorre por asserções Cypress com retry automático.

Os fluxos cobertos são interações de interface; por isso, a suíte não depende de interceptar uma API de backend específica. Se um endpoint estável for disponibilizado, `cy.intercept()` com alias poderá ser acrescentado nos pontos em que a resposta for necessária para sincronizar o fluxo.

## Instalação

Pré-requisitos: Node.js e npm instalados.

Na raiz do projeto, instale as dependências:

```bash
npm install
```

## Executar os testes

Modo interativo:

```bash
npm run cy:open
```

Na janela do Cypress, selecione **E2E Testing**, escolha um navegador e execute os arquivos de teste.

Modo headless:

```bash
npm run cy:run
```

Para executar em um navegador específico instalado:

```bash
npm run cy:run -- --browser chrome
```
