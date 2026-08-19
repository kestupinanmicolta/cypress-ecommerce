import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

describe('Flujo completo de compra E2E', () => {
  const homePage = new HomePage();

  beforeEach(() => {
    homePage.visit();
  });

  it('buscar producto y agregar al carrito', () => {
    const productPage = new ProductPage();
    const cartPage = new CartPage();

    homePage.searchProduct('hammer');
    homePage.elements.productCards().first().should('be.visible');

    homePage.clickProduct(0);
    productPage.elements.productName().should('be.visible');

    productPage.addToCart(1);

    cartPage.visit();
    cartPage.elements.cartItems().should('have.length', 1);
  });

  it('agregar múltiples productos al carrito', () => {
    const productPage = new ProductPage();
    const cartPage = new CartPage();

    homePage.searchProduct('hammer');
    homePage.clickProduct(0);
    productPage.addToCart(2);

    homePage.visit();
    homePage.searchProduct('nail');
    homePage.clickProduct(0);
    productPage.addToCart(3);

    cartPage.visit();
    cartPage.elements.cartItems().should('have.length', 2);
  });

  it('eliminar producto del carrito', () => {
    const productPage = new ProductPage();
    const cartPage = new CartPage();

    homePage.searchProduct('hammer');
    homePage.clickProduct(0);
    productPage.addToCart(1);

    cartPage.visit();
    cartPage.elements.cartItems().should('have.length', 1);

    cartPage.removeItem(0);
    cartPage.isCartEmpty();
  });
});

describe('Búsqueda de productos', () => {
  const homePage = new HomePage();

  beforeEach(() => {
    homePage.visit();
  });

  it('buscar producto existente', () => {
    homePage.searchProduct('hammer');
    homePage.getProductCount().should('be.greaterThan', 0);
  });

  it('buscar producto inexistente', () => {
    homePage.searchProduct('xyznonexistent');
    homePage.getProductCount().should('equal', 0);
  });

  it('mostrar todos los productos inicialmente', () => {
    homePage.getProductCount().should('be.greaterThan', 0);
  });
});

describe('Detalle de producto', () => {
  it('mostrar información completa del producto', () => {
    const homePage = new HomePage();
    const productPage = new ProductPage();

    homePage.visit();
    homePage.clickProduct(0);

    productPage.elements.productName().should('be.visible');
    productPage.elements.productPrice().should('be.visible');
    productPage.elements.addToCartButton().should('be.visible');
  });
});
