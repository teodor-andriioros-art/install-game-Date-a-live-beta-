import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import useAuth from '../../hooks/useAuth';
import LoginPage from './LoginPage';

vi.mock('../../hooks/useAuth', () => ({ default: vi.fn() }));

const login = vi.fn();

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/login']}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/main" element={<p>ГОЛОВНА СТОРІНКА</p>} />
        <Route path="/register" element={<p>СТОРІНКА РЕЄСТРАЦІЇ</p>} />
      </Routes>
    </MemoryRouter>
  );
}

async function fillForm(user, email, password) {
  await user.type(screen.getByPlaceholderText('Ваша електронна пошта'), email);
  await user.type(screen.getByPlaceholderText('Пароль'), password);
}

describe('LoginPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ login });
  });

  it('показує форму входу', () => {
    renderPage();

    expect(screen.getByRole('heading', { name: 'Вхід' })).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText('Ваша електронна пошта')
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Пароль')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Увійти' })).toBeInTheDocument();
  });

  it('має посилання на сторінку реєстрації', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('link', { name: 'Зареєструватися' }));

    expect(screen.getByText('СТОРІНКА РЕЄСТРАЦІЇ')).toBeInTheDocument();
  });

  it('показує помилку, якщо поля порожні', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('button', { name: 'Увійти' }));

    expect(screen.getByText('Введіть пошту та пароль')).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  it('входить і відкриває головну', async () => {
    const user = userEvent.setup();
    login.mockResolvedValue();
    renderPage();

    await fillForm(user, 'test@gmail.com', '123456');
    await user.click(screen.getByRole('button', { name: 'Увійти' }));

    expect(login).toHaveBeenCalledWith('test@gmail.com', '123456');
    expect(await screen.findByText('ГОЛОВНА СТОРІНКА')).toBeInTheDocument();
  });

  it('показує помилку, якщо пароль невірний', async () => {
    const user = userEvent.setup();
    login.mockRejectedValue(new Error('Невірна пошта або пароль'));
    renderPage();

    await fillForm(user, 'test@gmail.com', 'wrongpass');
    await user.click(screen.getByRole('button', { name: 'Увійти' }));

    expect(
      await screen.findByText('Невірна пошта або пароль')
    ).toBeInTheDocument();
    expect(screen.queryByText('ГОЛОВНА СТОРІНКА')).not.toBeInTheDocument();
  });

  it('під час входу вимикає кнопку й показує «Зачекайте...»', async () => {
    const user = userEvent.setup();
    login.mockReturnValue(new Promise(() => {}));
    renderPage();

    await fillForm(user, 'test@gmail.com', '123456');
    await user.click(screen.getByRole('button', { name: 'Увійти' }));

    expect(
      await screen.findByRole('button', { name: 'Зачекайте...' })
    ).toBeDisabled();
  });
});
