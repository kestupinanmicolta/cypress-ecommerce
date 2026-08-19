/// <reference types="cypress" />

import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';

declare global {
  namespace Cypress {
    interface Chainable {
      login(email: string, password: string): Chainable<void>;
      addToCart(productName: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add('login', (email: string, password: string) => {
  const loginPage = new LoginPage();
  loginPage.visit();
  loginPage.login(email, password);
});

Cypress.Commands.add('addToCart', (productName: string) => {
  const homePage = new HomePage();
  const productPage = new ProductPage();

  homePage.visit();
  homePage.searchProduct(productName);
  homePage.clickProduct(0);
  productPage.addToCart(1);
});

export {};
