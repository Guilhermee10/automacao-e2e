/// <reference types="cypress" />

import registerPage from '../support/page-objects/register.page'
import loginPage from '../support/page-objects/login.page'

describe('E2E - Hub de Leitura: cadastro seguido de login', () => {

  let usuario

  before(() => {
    // Dados fixos vêm do fixture. O e-mail é gerado na hora (único a cada execução),
    // senão o 2º run falharia porque o e-mail já estaria cadastrado.
    cy.fixture('usuario').then((dados) => {
      usuario = { ...dados, email: `e2e.${Date.now()}@teste.com` }
    })
  })

  beforeEach(() => {
    // Mesmo cookie usado no projeto base para a tela não exibir o aviso inicial.
    cy.setCookie('jwt_education_shown', 'true')
  })

  it('Deve cadastrar um novo usuário e fazer login com os mesmos dados', () => {

    // ---------- 1. CADASTRO ----------
    // Espia a chamada POST que o formulário envia à API (sem alterar a resposta).
    cy.intercept('POST', '**/api/**').as('cadastroApi')

    registerPage.visit()
    registerPage.preencherFormulario(usuario)
    registerPage.cadastrar()

    // Valida que a API aceitou o cadastro (200 ou 201).
    cy.wait('@cadastroApi').its('response.statusCode').should('be.oneOf', [200, 201])

    // ---------- 2. LOGIN com os MESMOS dados ----------
    cy.intercept('POST', '**/api/login').as('loginApi')

    loginPage.visit()
    loginPage.fazerLogin(usuario.email, usuario.senha)

    // ---------- 3. VALIDAÇÕES ----------
    cy.wait('@loginApi').its('response.statusCode').should('eq', 200)
    cy.url().should('include', 'dashboard')
    // O nome cadastrado aparece na tela (matchCase:false porque o CSS pode deixar o texto em maiúsculas).
    cy.contains(usuario.nome, { matchCase: false }).should('be.visible')
  })

})
