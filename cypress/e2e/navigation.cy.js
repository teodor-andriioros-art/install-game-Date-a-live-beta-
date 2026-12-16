/* global describe, it, cy */

describe('Навігація між сторінками', () => {
  it('головна адреса перенаправляє на реєстрацію', () => {
    cy.visit('/');

    cy.url().should('include', '/register');
    cy.contains('h2', 'Реєстрація').should('be.visible');
  });

  it('показує назву сайту на сторінках авторизації', () => {
    cy.visit('/register');
    cy.contains('h1', 'Date a Live Betta 1.0').should('be.visible');

    cy.visit('/login');
    cy.contains('h1', 'Date a Live Betta 1.0').should('be.visible');
  });

  it('з реєстрації можна перейти на вхід і повернутися назад', () => {
    cy.visit('/register');

    cy.contains('a', 'Увійти').click();
    cy.url().should('include', '/login');
    cy.contains('h2', 'Вхід').should('be.visible');

    cy.contains('a', 'Зареєструватися').click();
    cy.url().should('include', '/register');
    cy.contains('h2', 'Реєстрація').should('be.visible');
  });
});
