// Page Object da tela de cadastro: http://localhost:3000/register.html
// Aqui ficam os SELETORES (getters) e as AÇÕES da tela. O spec só chama os métodos.
class RegisterPage {
  // ----- Seletores -----
  get campoNome() { return cy.get('#name') }
  get campoEmail() { return cy.get('#email') }
  get campoTelefone() { return cy.get('#phone') }
  get campoSenha() { return cy.get('#password') }
  get campoConfirmaSenha() { return cy.get('#confirm-password') }
  get checkTermos() { return cy.get('#terms-agreement') }
  // O botão fica dentro de <div class="d-grid"> do formulário #register-form.
  get botaoCadastrar() { return cy.get('#register-form .d-grid button').first() }

  // ----- Ações -----
  visit() {
    cy.visit('register.html')
  }

  preencherFormulario({ nome, email, telefone, senha }) {
    this.campoNome.type(nome)
    this.campoEmail.type(email)
    if (telefone) this.campoTelefone.type(telefone) // campo opcional
    this.campoSenha.type(senha)
    this.campoConfirmaSenha.type(senha)
    this.checkTermos.check()
  }

  cadastrar() {
    this.botaoCadastrar.click()
  }
}

export default new RegisterPage()
