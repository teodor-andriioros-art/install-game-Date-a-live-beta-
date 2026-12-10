import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import useAuth from './hooks/useAuth';
import useFetch from './hooks/useFetch';

vi.mock('./hooks/useAuth', () => ({ default: vi.fn() }));
vi.mock('./hooks/useFetch', () => ({ default: vi.fn() }));

function mockUser(user) {
  useAuth.mockReturnValue({
    user,
    register: vi.fn(),
    login: vi.fn(),
    loginAsGuest: vi.fn(),
    logout: vi.fn(),
  });
}

function renderAt(path) {
  window.history.pushState({}, '', path);
  return render(<App />);
}

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useFetch.mockReturnValue({ data: null, loading: true, error: '' });
  });

  it('головна адреса «/» перенаправляє на реєстрацію', () => {
    mockUser(null);
    renderAt('/');

    expect(
      screen.getByRole('heading', { name: 'Реєстрація' })
    ).toBeInTheDocument();
  });

  it('/register показує реєстрацію', () => {
    mockUser(null);
    renderAt('/register');

    expect(
      screen.getByRole('heading', { name: 'Реєстрація' })
    ).toBeInTheDocument();
  });

  it('/login показує вхід', () => {
    mockUser(null);
    renderAt('/login');

    expect(screen.getByRole('heading', { name: 'Вхід' })).toBeInTheDocument();
  });

  it('/main без входу перенаправляє на вхід', () => {
    mockUser(null);
    renderAt('/main');

    expect(screen.getByRole('heading', { name: 'Вхід' })).toBeInTheDocument();
  });

  it('/main після входу показує головну сторінку', () => {
    mockUser({ id: '1', email: 'test@gmail.com' });
    renderAt('/main');

    expect(screen.getByRole('heading', { name: 'Опис:' })).toBeInTheDocument();
  });

  it('/download без входу перенаправляє на вхід', () => {
    mockUser(null);
    renderAt('/download');

    expect(screen.getByRole('heading', { name: 'Вхід' })).toBeInTheDocument();
  });

  it('/download після входу показує сторінку завантаження', () => {
    mockUser({ id: '1', email: 'test@gmail.com' });
    renderAt('/download');

    expect(screen.getByText('Реклама')).toBeInTheDocument();
  });
});
