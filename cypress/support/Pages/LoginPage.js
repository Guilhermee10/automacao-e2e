class LoginPage {
  visit() {
    cy.visit('/minha-conta/');
  }

  preencherEmail(email) {
    cy.get('#username').type(email);
  }

  preencherSenha(senha) {
    cy.get('#password').type(senha);
  }

  clicarEntrar() {
    cy.get('[name="login"]').click();
  }

  fazerLogin(email, senha) {
    this.visit();
    this.preencherEmail(email);
    this.preencherSenha(senha);
    this.clicarEntrar();
  }
}

export default new LoginPage();
