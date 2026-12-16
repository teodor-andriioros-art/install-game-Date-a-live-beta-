/* global describe, it, cy, beforeEach, expect */

function yearsAgo(n) {
  return String(new Date().getFullYear() - n);
}

function pickBirth(day, month, year) {
  cy.get('select').eq(0).select(day);
  cy.get('select').eq(1).select(month);
  cy.get('select').eq(2).select(year);
}

describe('Форма реєстрації', () => {
  beforeEach(() => {
    cy.visit('/register');
  });

  it('показує всі поля форми', () => {
    cy.get('select').should('have.length', 3);
    cy.get('input[type="email"]').should('be.visible');
    cy.get('input[type="password"]').should('be.visible');
    cy.contains('button', 'Зареєструватися').should('be.visible');
    cy.contains('button', 'Увійти без реєстрації').should('be.visible');
  });

  it('показує помилку для порожньої пошти', () => {
    cy.contains('button', 'Зареєструватися').click();

    cy.contains('Введіть коректну електронну пошту').should('be.visible');
    cy.url().should('include', '/register');
  });

  it('показує помилку для короткого пароля', () => {
    cy.get('input[type="email"]').type('test@gmail.com');
    cy.get('input[type="password"]').type('123');
    cy.contains('button', 'Зареєструватися').click();

    cy.contains('Пароль має містити щонайменше 6 символів').should(
      'be.visible'
    );
    cy.url().should('include', '/register');
  });

  it('не пускає гостем без дати народження', () => {
    cy.contains('button', 'Увійти без реєстрації').click();

    cy.contains('Вкажіть коректну дату народження').should('be.visible');
    cy.url().should('include', '/register');
  });

  it('не приймає неіснуючу дату (31 лютого)', () => {
    pickBirth('31', 'Лютий', yearsAgo(30));
    cy.contains('button', 'Увійти без реєстрації').click();

    cy.contains('Вкажіть коректну дату народження').should('be.visible');
  });

  it('не пускає гостем, якщо немає 18 років', () => {
    pickBirth('1', 'Січень', yearsAgo(10));
    cy.contains('button', 'Увійти без реєстрації').click();

    cy.contains('Доступ до гри дозволено лише з 18 років').should('be.visible');
    cy.url().should('include', '/register');
  });

  it('пускає дорослого гостем на головну сторінку', () => {
    pickBirth('1', 'Січень', yearsAgo(30));
    cy.contains('button', 'Увійти без реєстрації').click();

    cy.url().should('include', '/main');
    cy.contains('Ви увійшли як: гість').should('be.visible');
    cy.window().then((win) => {
      const user = JSON.parse(win.localStorage.getItem('user'));
      expect(user.guest).to.eq(true);
    });
  });

  it('показує помилку, якщо пошта вже зареєстрована', () => {
    cy.intercept('POST', /accounts:signUp/, {
      statusCode: 400,
      body: {
        error: {
          code: 400,
          message: 'EMAIL_EXISTS',
          errors: [
            { message: 'EMAIL_EXISTS', domain: 'global', reason: 'invalid' },
          ],
        },
      },
    }).as('signUp');

    cy.get('input[type="email"]').type('busy@gmail.com');
    cy.get('input[type="password"]').type('123456');
    cy.contains('button', 'Зареєструватися').click();

    cy.wait('@signUp');
    cy.contains('Користувач з такою поштою вже існує').should('be.visible');
    cy.url().should('include', '/register');
  });
});
