describe('Carrinho de compras', () => {
  it('exibe produtos disponíveis no inventário', () => {
    cy.loginAsStandardUser();
    cy.url().should('include', '/inventory.html');

    cy.get('[data-test="inventory-item"]').should('have.length.greaterThan', 0);
    cy.get('[data-test="inventory-item-name"]')
      .should('be.visible')
      .and('contain.text', 'Sauce Labs Backpack');
  });

  it('adiciona um produto ao carrinho e atualiza o indicador', () => {
    cy.loginAsStandardUser();
    cy.url().should('include', '/inventory.html');

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1');
    cy.get('[data-test="remove-sauce-labs-backpack"]').should('be.visible');
  });

  it('remove um produto do carrinho', () => {
    cy.loginAsStandardUser();
    cy.url().should('include', '/inventory.html');

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="inventory-item-name"]')
      .should('be.visible')
      .and('have.text', 'Sauce Labs Backpack');

    cy.get('[data-test="remove-sauce-labs-backpack"]').click();

    cy.get('[data-test="inventory-item-name"]').should('not.exist');
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist');
  });
});
