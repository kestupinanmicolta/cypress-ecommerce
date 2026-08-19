export class ProductPage {
  elements = {
    productName: () => cy.get('[data-testid="product-name"]'),
    productPrice: () => cy.get('[data-testid="product-price"]'),
    addToCartButton: () => cy.get('[data-testid="add-to-cart"]'),
    quantityInput: () => cy.get('[data-testid="quantity"]'),
    relatedProducts: () => cy.get('[data-testid="related-product"]'),
  };

  getProductName() {
    return this.elements.productName().invoke('text');
  }

  getProductPrice() {
    return this.elements.productPrice().invoke('text');
  }

  addToCart(quantity: number = 1) {
    this.elements.quantityInput().clear().type(quantity.toString());
    this.elements.addToCartButton().click();
    return this;
  }

  getRelatedProductsCount() {
    return this.elements.relatedProducts().its('length');
  }
}
