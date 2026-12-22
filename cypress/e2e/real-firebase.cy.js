/* global describe, it, cy, Cypress */

// Ці тести працюють зі справжнім Firebase і створюють тестового користувача.
// Запуск: npx cypress run --env REAL_FIREBASE=true
const describeReal = Cypress.env('REAL_FIREBASE') ? describe : describe.skip;

describeReal('Справжній Firebase', () => {
  const email = `e2e-${Date.now()}@example.com`;
  const password = 'Test123456';

  it('реєструє нового користувача й відкриває головну', () => {
    cy.visit('/register');

    cy.get('input[type="email"]').type(email);
    cy.get('input[type="password"]').type(password);
    cy.contains('button', 'Зареєструватися').click();

    cy.url({ timeout: 15000 }).should('include', '/main');
    cy.contains(`Ви увійшли як: ${email}`).should('be.visible');
  });

  it('виходить і входить тим самим користувачем', () => {
    cy.visit('/login');

    cy.get('input[type="email"]').type(email);
    cy.get('input[type="password"]').type(password);
    cy.contains('button', 'Увійти').click();

    cy.url({ timeout: 15000 }).should('include', '/main');

    cy.contains('button', 'Вийти').click();
    cy.url().should('include', '/login');
  });

  it('дані гри завантажуються з Firestore', () => {
    cy.visit('/main', {
      onBeforeLoad(win) {
        win.localStorage.setItem(
          'user',
          JSON.stringify({ id: 'e2e-user', email })
        );
      },
    });

    cy.contains('Завантаження...', { timeout: 15000 }).should('not.exist');
    cy.contains('Не вдалося завантажити дані з Firebase').should('not.exist');
    cy.contains('Дані не знайдено в базі').should('not.exist');
  });
});
