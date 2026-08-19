export class LoginPage {
  elements = {
    emailInput: () => cy.get('[data-testid="email"]'),
    passwordInput: () => cy.get('[data-testid="password"]'),
    loginButton: () => cy.get('[data-testid="login-submit"]'),
    errorMessage: () => cy.get('[data-testid="login-error"]'),
    forgotPasswordLink: () => cy.get('[data-testid="forgot-password"]'),
  };

  visit() {
    cy.visit('/#/login');
    return this;
  }

  login(email: string, password: string) {
    this.elements.emailInput().clear().type(email);
    this.elements.passwordInput().clear().type(password);
    this.elements.loginButton().click();
    return this;
  }

  getErrorMessage() {
    return this.elements.errorMessage().invoke('text');
  }

  isErrorVisible() {
    return this.elements.errorMessage().should('be.visible');
  }
}
