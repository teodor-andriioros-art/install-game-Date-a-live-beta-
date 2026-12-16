/* global describe, it, cy */

function yearsAgo(n) {
  return String(new Date().getFullYear() - n);
}

function visitAsUser(path) {
  cy.visit(path, {
    onBeforeLoad(win) {
      win.localStorage.setItem(
        'user',
        JSON.stringify({ id: 'e2e-user', email: 'e2e@test.com' })
      );
    },
  });
}

describe('Головна сторінка та сторінка завантаження', () => {
  it('головна показує основні блоки', () => {
    visitAsUser('/main');

    cy.contains('h2', 'ГЕЙМПЛЕЙ').should('be.visible');
    cy.contains('h3', 'Опис:').should('be.visible');
    cy.contains('Windows').should('be.visible');
    cy.contains('Linux').should('be.visible');
    cy.contains('Mac OS').should('be.visible');
    cy.contains('Мінімальні системні вимоги:').should('be.visible');
    cy.contains('button', 'Підтримати автора').should('be.visible');
  });

  it('кнопка Download на головній веде на сторінку завантаження', () => {
    visitAsUser('/main');

    cy.contains('a', 'Download').click();

    cy.url().should('include', '/download');
    cy.contains('Реклама').should('be.visible');
  });

  it('сторінка завантаження показує кнопки й рекламу', () => {
    visitAsUser('/download');

    cy.get('img[alt="Date a Live: Betta"]').should('be.visible');
    cy.contains('button', 'Download 1').should('be.visible');
    cy.contains('button', 'Download 2').should('be.visible');
    cy.contains('Реклама').should('be.visible');
    cy.contains('button', 'Підтримати автора').should('be.visible');
  });

  it('повний шлях: реєстрація, гість, головна, завантаження', () => {
    cy.visit('/');
    cy.url().should('include', '/register');

    cy.get('select').eq(0).select('1');
    cy.get('select').eq(1).select('Січень');
    cy.get('select').eq(2).select(yearsAgo(25));
    cy.contains('button', 'Увійти без реєстрації').click();

    cy.url().should('include', '/main');
    cy.contains('a', 'Download').click();

    cy.url().should('include', '/download');
    cy.contains('button', 'Download 1').should('be.visible');
  });
});
