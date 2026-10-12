// Page Object da tela de login: http://localhost:3000/login.html
class LoginPage {
  // ----- Seletores -----
  get campoEmail() { return cy.get('#email') }
  get campoSenha() { return cy.get('#password') }
  get botaoLogin() { return cy.get('#login-btn') }

  // ----- Ações -----
  visit() {
    cy.visit('login.html')
  }

  fazerLogin(email, senha) {
    this.campoEmail.type(email)
    this.campoSenha.type(senha)
    this.botaoLogin.click()
  }
}

export default new LoginPage()
