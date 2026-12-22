/* global describe, it, cy, */

const user = { id: 'e2e-user', email: 'e2e@test.com' };

function visitAsUser(path) {
  cy.visit(path, {
    onBeforeLoad(win) {
      win.localStorage.setItem('user', JSON.stringify(user));
    },
  });
}

describe('Захищені сторінки', () => {
  it('/main без входу перенаправляє на вхід', () => {
    cy.visit('/main');

    cy.url().should('include', '/login');
    cy.contains('h2', 'Вхід').should('be.visible');
  });

  it('/download без входу перенаправляє на вхід', () => {
    cy.visit('/download');

    cy.url().should('include', '/login');
  });

  it('/main відкривається, якщо користувач увійшов', () => {
    visitAsUser('/main');

    cy.url().should('include', '/main');
    cy.contains('h3', 'Опис:').should('be.visible');
    cy.contains('Ви увійшли як: e2e@test.com').should('be.visible');
  });

  it('/download відкривається, якщо користувач увійшов', () => {
    visitAsUser('/download');

    cy.url().should('include', '/download');
    cy.contains('Реклама').should('be.visible');
  });

  it('після виходу сторінки знову закриті', () => {
    visitAsUser('/main');

    cy.contains('button', 'Вийти').click();

    cy.url().should('include', '/login');
    cy.window().its('localStorage').invoke('getItem', 'user').should('be.null');

    cy.visit('/main');
    cy.url().should('include', '/login');
  });
});
