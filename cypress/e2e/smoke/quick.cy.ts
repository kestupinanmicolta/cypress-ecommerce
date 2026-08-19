import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

describe('Login de usuario', () => {
  const loginPage = new LoginPage();

  beforeEach(() => {
    loginPage.visit();
  });

  it('login exitoso con credenciales válidas', () => {
    loginPage.login('test@example.com', 'password123');
    loginPage.elements.errorMessage().should('not.exist');
  });

  it('login fallido con credenciales inválidas', () => {
    loginPage.login('invalid@email.com', 'wrongpassword');
    loginPage.isErrorVisible();
  });

  it('login con campos vacíos', () => {
    loginPage.login('', '');
    loginPage.isErrorVisible();
  });
});

describe('Búsqueda rápida', () => {
  it('buscar producto', () => {
    const homePage = new HomePage();
    homePage.visit();
    homePage.searchProduct('hammer');
    homePage.getProductCount().should('be.greaterThan', 0);
  });
});
