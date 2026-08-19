describe('API Tests', () => {
  const apiUrl = Cypress.env('apiUrl');

  it('GET /products should return products list', () => {
    cy.request(`${apiUrl}/products`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');
      expect(response.body.length).to.be.greaterThan(0);
    });
  });

  it('GET /products/:id should return single product', () => {
    cy.request(`${apiUrl}/products/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('name');
      expect(response.body).to.have.property('price');
    });
  });

  it('GET /products/:id with invalid id should return 404', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/products/99999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

  it('GET /categories should return categories list', () => {
    cy.request(`${apiUrl}/categories`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');
    });
  });

  it('response time should be under 2 seconds', () => {
    cy.request(`${apiUrl}/products`).then((response) => {
      expect(response.duration).to.be.lessThan(2000);
    });
  });
});
