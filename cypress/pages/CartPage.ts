export class CartPage {
  elements = {
    cartItems: () => cy.get('[data-testid="cart-item"]'),
    totalPrice: () => cy.get('[data-testid="total-price"]'),
    checkoutButton: () => cy.get('[data-testid="checkout"]'),
    removeButton: () => cy.get('[data-testid="remove-item"]'),
    quantityInput: () => cy.get('[data-testid="cart-quantity"]'),
    emptyCartMessage: () => cy.get('[data-testid="empty-cart"]'),
  };

  visit() {
    cy.visit('/#/cart');
    return this;
  }

  getCartItemsCount() {
    return this.elements.cartItems().its('length');
  }

  getTotalPrice() {
    return this.elements.totalPrice().invoke('text');
  }

  removeItem(index: number) {
    this.elements.removeButton().eq(index).click();
    return this;
  }

  updateQuantity(index: number, quantity: number) {
    this.elements.quantityInput().eq(index).clear().type(quantity.toString());
    return this;
  }

  proceedToCheckout() {
    this.elements.checkoutButton().click();
    return this;
  }

  isCartEmpty() {
    return this.elements.emptyCartMessage().should('be.visible');
  }
}
