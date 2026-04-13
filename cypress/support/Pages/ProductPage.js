class ProductPage {
  visit(urlProduto) {
    cy.visit(urlProduto);
  }

  selecionarTamanho(tamanho) {
    cy.get('.size-select, select[name="attribute_pa_tamanho"], select[name="attribute_size"]')
      .select(tamanho, { force: true });
  }

  adicionarAoCarrinho() {
    cy.get('[name="add-to-cart"]').click();
  }

  irParaCarrinho() {
    cy.get('.woocommerce-message a.button').click();
  }
}

export default new ProductPage();
