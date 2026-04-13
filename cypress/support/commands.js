// cypress/support/commands.js

/**
 * Comando customizado para login via UI
 */
Cypress.Commands.add('loginUI', (email, senha) => {
  cy.visit('/minha-conta/');
  cy.get('#username').type(email);
  cy.get('#password').type(senha);
  cy.get('[name="login"]').click();
  cy.url().should('include', '/minha-conta/');
});

/**
 * Comando customizado para adicionar produto ao carrinho pelo slug da URL
 */
Cypress.Commands.add('adicionarProdutoAoCarrinho', (urlProduto) => {
  cy.visit(urlProduto);
  // Seleciona variação se disponível
  cy.get('body').then(($body) => {
    if ($body.find('select[name^="attribute_"]').length > 0) {
      cy.get('select[name^="attribute_"]').first().find('option').not('[value=""]').first().then(($opt) => {
        cy.get('select[name^="attribute_"]').first().select($opt.val(), { force: true });
      });
    }
  });
  cy.get('[name="add-to-cart"]').click();
  cy.get('.woocommerce-message, .cart-contents').should('exist');
});

/**
 * Comando customizado para verificar pedido realizado com sucesso
 */
Cypress.Commands.add('verificarPedidoRealizado', () => {
  cy.get('.woocommerce-order-received, h1.entry-title').should('contain.text', 'pedido recebido').or('contain.text', 'Pedido recebido');
  cy.get('.woocommerce-order-overview').should('exist');
});
