describe('Login', () => {
  it('permite entrar com credenciais válidas', () => {
    cy.fixture('users').then(({ valid }) => {
      cy.login(valid.username, valid.password);
    });

    cy.url().should('include', '/inventory.html');
    cy.get('[data-test="inventory-container"]').should('be.visible');
  });

  it('bloqueia o acesso com senha inválida e informa o erro', () => {
    cy.fixture('users').then(({ invalidPassword }) => {
      cy.login(invalidPassword.username, invalidPassword.password);
    });

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username and password do not match');
    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);
  });
});
