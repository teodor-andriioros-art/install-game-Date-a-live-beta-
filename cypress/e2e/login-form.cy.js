/* global describe, it, cy, beforeEach */

describe('Форма входу', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('показує поля форми входу', () => {
    cy.contains('h2', 'Вхід').should('be.visible');
    cy.get('input[type="email"]').should('be.visible');
    cy.get('input[type="password"]').should('be.visible');
    cy.contains('button', 'Увійти').should('be.visible');
  });

  it('показує помилку, якщо поля порожні', () => {
    cy.contains('button', 'Увійти').click();

    cy.contains('Введіть пошту та пароль').should('be.visible');
    cy.url().should('include', '/login');
  });

  it('показує помилку, якщо пароль невірний', () => {
    cy.intercept('POST', /accounts:signInWithPassword/, {
      statusCode: 400,
      body: {
        error: {
          code: 400,
          message: 'INVALID_LOGIN_CREDENTIALS',
          errors: [
            {
              message: 'INVALID_LOGIN_CREDENTIALS',
              domain: 'global',
              reason: 'invalid',
            },
          ],
        },
      },
    }).as('signIn');

    cy.get('input[type="email"]').type('test@gmail.com');
    cy.get('input[type="password"]').type('wrongpass');
    cy.contains('button', 'Увійти').click();

    cy.wait('@signIn');
    cy.contains('Невірна пошта або пароль').should('be.visible');
    cy.url().should('include', '/login');
  });
});
