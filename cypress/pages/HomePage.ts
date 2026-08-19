export class HomePage {
  elements = {
    searchInput: () => cy.get('[data-testid="search-query"]'),
    searchButton: () => cy.get('[data-testid="search-submit"]'),
    productCards: () => cy.get('[data-testid="product-card"]'),
    cartIcon: () => cy.get('[data-testid="nav-cart"]'),
    cartCount: () => cy.get('[data-testid="cart-count"]'),
    loginLink: () => cy.get('[data-testid="nav-login"]'),
    registerLink: () => cy.get('[data-testid="nav-register"]'),
  };

  visit() {
    cy.visit('/');
    return this;
  }

  searchProduct(query: string) {
    this.elements.searchInput().clear().type(query);
    this.elements.searchButton().click();
    return this;
  }

  getProductCount() {
    return this.elements.productCards().its('length');
  }

  clickProduct(index: number) {
    this.elements.productCards().eq(index).click();
    return this;
  }

  getCartCount() {
    return this.elements.cartCount().invoke('text');
  }
}
