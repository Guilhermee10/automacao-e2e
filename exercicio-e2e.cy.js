/// <reference types="cypress" />

import { faker } from '@faker-js/faker/locale/pt_BR';
import loginPage from '../support/pages/LoginPage';
import productPage from '../support/pages/ProductPage';
import checkoutPage from '../support/pages/CheckoutPage';

describe('Exercício E2E - Pedido ponta a ponta', () => {

  // Carrega os dados do fixture
  let dados;

  before(() => {
    cy.fixture('usuario').then((fixture) => {
      dados = fixture;
    });
  });

  it('Deve realizar um pedido completo do início ao fim', () => {

    // -------------------------------------------------------
    // 1. LOGIN
    // -------------------------------------------------------
    loginPage.fazerLogin(dados.usuario.email, dados.usuario.senha);
    cy.url().should('include', '/minha-conta/');

    // -------------------------------------------------------
    // 2. NAVEGAR ATÉ O PRODUTO E ADICIONAR AO CARRINHO
    // -------------------------------------------------------
    cy.adicionarProdutoAoCarrinho(dados.produto.url);

    // -------------------------------------------------------
    // 3. IR PARA O CARRINHO E VERIFICAR O PRODUTO
    // -------------------------------------------------------
    cy.visit('/carrinho/');
    cy.get('.cart_item').should('exist');
    cy.get('.cart_item').contains(dados.produto.nome).should('be.visible');

    // -------------------------------------------------------
    // 4. AVANÇAR PARA O CHECKOUT
    // -------------------------------------------------------
    cy.get('.checkout-button').click();
    cy.url().should('include', '/finalizar-compra/');

    // -------------------------------------------------------
    // 5. PREENCHER DADOS DE COBRANÇA COM FAKER
    // -------------------------------------------------------
    const nomeAleatorio     = faker.person.firstName();
    const sobrenomeAleatorio = faker.person.lastName();
    const telefoneAleatorio  = faker.phone.number('119########');

    checkoutPage.preencherDadosCobranca({
      nome:      nomeAleatorio,
      sobrenome: sobrenomeAleatorio,
      empresa:   faker.company.name(),
      pais:      dados.endereco.pais,
      endereco1: dados.endereco.endereco1,
      endereco2: dados.endereco.endereco2,
      cidade:    dados.endereco.cidade,
      estado:    dados.endereco.estado,
      cep:       dados.endereco.cep,
      telefone:  telefoneAleatorio,
    });

    // -------------------------------------------------------
    // 6. SELECIONAR FORMA DE PAGAMENTO E FINALIZAR
    // -------------------------------------------------------
    checkoutPage.selecionarPagamentoDinheiro();
    checkoutPage.finalizarPedido();

    // -------------------------------------------------------
    // 7. VERIFICAR CONFIRMAÇÃO DO PEDIDO
    // -------------------------------------------------------
    cy.verificarPedidoRealizado();
    cy.get('.woocommerce-order-overview__order').should('exist');
  });

});
