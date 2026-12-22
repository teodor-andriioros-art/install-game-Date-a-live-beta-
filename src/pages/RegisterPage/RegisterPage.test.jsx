import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import useAuth from '../../hooks/useAuth';
import RegisterPage from './RegisterPage';

vi.mock('../../hooks/useAuth', () => ({ default: vi.fn() }));

const register = vi.fn();
const loginAsGuest = vi.fn();

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/register']}>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/main" element={<p>ГОЛОВНА СТОРІНКА</p>} />
        <Route path="/login" element={<p>СТОРІНКА ВХОДУ</p>} />
      </Routes>
    </MemoryRouter>
  );
}

async function pickBirth(user, day, month, year) {
  const [daySelect, monthSelect, yearSelect] = screen.getAllByRole('combobox');

  await user.selectOptions(daySelect, day);
  await user.selectOptions(monthSelect, month);
  await user.selectOptions(yearSelect, year);
}

async function fillForm(user, email, password) {
  await user.type(screen.getByPlaceholderText('Ваша електронна пошта'), email);
  await user.type(screen.getByPlaceholderText('Пароль'), password);
}

describe('RegisterPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ register, loginAsGuest });
  });

  it('показує форму реєстрації', () => {
    renderPage();

    expect(
      screen.getByRole('heading', { name: 'Реєстрація' })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('combobox')).toHaveLength(3);
    expect(
      screen.getByPlaceholderText('Ваша електронна пошта')
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Пароль')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Зареєструватися' })
    ).toBeInTheDocument();
  });

  it('має посилання на сторінку входу', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('link', { name: 'Увійти' }));

    expect(screen.getByText('СТОРІНКА ВХОДУ')).toBeInTheDocument();
  });

  it('показує помилку для порожньої пошти', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('button', { name: 'Зареєструватися' }));

    expect(
      screen.getByText('Введіть коректну електронну пошту')
    ).toBeInTheDocument();
    expect(register).not.toHaveBeenCalled();
  });

  it('показує помилку для короткого пароля', async () => {
    const user = userEvent.setup();
    renderPage();

    await fillForm(user, 'test@gmail.com', '123');
    await user.click(screen.getByRole('button', { name: 'Зареєструватися' }));

    expect(
      screen.getByText('Пароль має містити щонайменше 6 символів')
    ).toBeInTheDocument();
    expect(register).not.toHaveBeenCalled();
  });

  it('реєструє користувача й відкриває головну', async () => {
    const user = userEvent.setup();
    register.mockResolvedValue();
    renderPage();

    await fillForm(user, 'test@gmail.com', '123456');
    await user.click(screen.getByRole('button', { name: 'Зареєструватися' }));

    expect(register).toHaveBeenCalledWith('test@gmail.com', '123456');
    expect(await screen.findByText('ГОЛОВНА СТОРІНКА')).toBeInTheDocument();
  });

  it('показує помилку, якщо реєстрація не вдалась', async () => {
    const user = userEvent.setup();
    register.mockRejectedValue(
      new Error('Користувач з такою поштою вже існує')
    );
    renderPage();

    await fillForm(user, 'test@gmail.com', '123456');
    await user.click(screen.getByRole('button', { name: 'Зареєструватися' }));

    expect(
      await screen.findByText('Користувач з такою поштою вже існує')
    ).toBeInTheDocument();
    expect(screen.queryByText('ГОЛОВНА СТОРІНКА')).not.toBeInTheDocument();
  });

  it('під час реєстрації вимикає кнопку й показує «Зачекайте...»', async () => {
    const user = userEvent.setup();
    register.mockReturnValue(new Promise(() => {}));
    renderPage();

    await fillForm(user, 'test@gmail.com', '123456');
    await user.click(screen.getByRole('button', { name: 'Зареєструватися' }));

    expect(await screen.findByText('Зачекайте...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Зачекайте...' })).toBeDisabled();
  });

  it('вхід гостем без дати народження дає помилку', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(
      screen.getByRole('button', { name: 'Увійти без реєстрації' })
    );

    expect(
      screen.getByText('Вкажіть коректну дату народження')
    ).toBeInTheDocument();
    expect(loginAsGuest).not.toHaveBeenCalled();
  });

  it('вхід гостем із неіснуючою датою дає помилку', async () => {
    const user = userEvent.setup();
    renderPage();

    await pickBirth(user, '31', 'Лютий', String(new Date().getFullYear() - 30));
    await user.click(
      screen.getByRole('button', { name: 'Увійти без реєстрації' })
    );

    expect(
      screen.getByText('Вкажіть коректну дату народження')
    ).toBeInTheDocument();
  });

  it('вхід гостем до 18 років заборонений', async () => {
    const user = userEvent.setup();
    renderPage();

    await pickBirth(user, '1', 'Січень', String(new Date().getFullYear() - 10));
    await user.click(
      screen.getByRole('button', { name: 'Увійти без реєстрації' })
    );

    expect(
      screen.getByText('Доступ до гри дозволено лише з 18 років')
    ).toBeInTheDocument();
    expect(loginAsGuest).not.toHaveBeenCalled();
  });

  it('дорослий може увійти гостем', async () => {
    const user = userEvent.setup();
    renderPage();

    await pickBirth(user, '1', 'Січень', String(new Date().getFullYear() - 30));
    await user.click(
      screen.getByRole('button', { name: 'Увійти без реєстрації' })
    );

    expect(loginAsGuest).toHaveBeenCalledTimes(1);
    expect(screen.getByText('ГОЛОВНА СТОРІНКА')).toBeInTheDocument();
  });
});
