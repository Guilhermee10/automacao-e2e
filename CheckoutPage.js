class CheckoutPage {
  visit() {
    cy.visit('/finalizar-compra/');
  }

  preencherNome(nome) {
    cy.get('#billing_first_name').clear().type(nome);
  }

  preencherSobrenome(sobrenome) {
    cy.get('#billing_last_name').clear().type(sobrenome);
  }

  preencherEmpresa(empresa) {
    cy.get('#billing_company').clear().type(empresa);
  }

  selecionarPais(pais) {
    cy.get('#billing_country').select(pais, { force: true });
  }

  preencherEndereco(endereco) {
    cy.get('#billing_address_1').clear().type(endereco);
  }

  preencherEndereco2(complemento) {
    cy.get('#billing_address_2').clear().type(complemento);
  }

  preencherCidade(cidade) {
    cy.get('#billing_city').clear().type(cidade);
  }

  selecionarEstado(estado) {
    cy.get('#billing_state').select(estado, { force: true });
  }

  preencherCep(cep) {
    cy.get('#billing_postcode').clear().type(cep);
  }

  preencherTelefone(telefone) {
    cy.get('#billing_phone').clear().type(telefone);
  }

  preencherEmail(email) {
    cy.get('#billing_email').clear().type(email);
  }

  selecionarPagamentoDinheiro() {
    cy.get('#payment_method_bacs, #payment_method_cod').first().check({ force: true });
  }

  finalizarPedido() {
    cy.get('#place_order').click();
  }

  preencherDadosCobranca({ nome, sobrenome, empresa, pais, endereco1, endereco2, cidade, estado, cep, telefone, email }) {
    this.preencherNome(nome);
    this.preencherSobrenome(sobrenome);
    if (empresa) this.preencherEmpresa(empresa);
    this.selecionarPais(pais);
    this.preencherEndereco(endereco1);
    if (endereco2) this.preencherEndereco2(endereco2);
    this.preencherCidade(cidade);
    this.selecionarEstado(estado);
    this.preencherCep(cep);
    this.preencherTelefone(telefone);
    if (email) this.preencherEmail(email);
  }
}

export default new CheckoutPage();
