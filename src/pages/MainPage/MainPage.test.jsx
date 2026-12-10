import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import useAuth from '../../hooks/useAuth';
import useFetch from '../../hooks/useFetch';
import { renderWithRouter } from '../../test/renderWithRouter';
import MainPage from './MainPage';

vi.mock('../../hooks/useAuth', () => ({ default: vi.fn() }));
vi.mock('../../hooks/useFetch', () => ({ default: vi.fn() }));

const game = {
  description: 'Опис гри з бази',
  rating: 3,
  requirements: { cpu: 'CPU з бази', ram: 'RAM з бази', disk: 'Диск з бази' },
};

describe('MainPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({
      user: { id: '1', email: 'test@gmail.com' },
      logout: vi.fn(),
    });
  });

  it('показує «Завантаження...», поки дані не прийшли', () => {
    useFetch.mockReturnValue({ data: null, loading: true, error: '' });
    renderWithRouter(<MainPage />);

    expect(screen.getByText('Завантаження...')).toBeInTheDocument();
  });

  it('показує помилку, якщо дані не завантажились', () => {
    useFetch.mockReturnValue({
      data: null,
      loading: false,
      error: 'Не вдалося завантажити дані з Firebase',
    });
    renderWithRouter(<MainPage />);

    expect(
      screen.getByText('Не вдалося завантажити дані з Firebase')
    ).toBeInTheDocument();
    expect(screen.queryByText('Завантаження...')).not.toBeInTheDocument();
  });

  it('показує опис і системні вимоги з бази', () => {
    useFetch.mockReturnValue({ data: game, loading: false, error: '' });
    renderWithRouter(<MainPage />);

    expect(screen.getByText('Опис гри з бази')).toBeInTheDocument();
    expect(screen.getByText('CPU з бази')).toBeInTheDocument();
    expect(screen.getByText('RAM з бази')).toBeInTheDocument();
    expect(screen.getByText('Диск з бази')).toBeInTheDocument();
  });

  it('показує рейтинг з бази', () => {
    useFetch.mockReturnValue({ data: game, loading: false, error: '' });
    renderWithRouter(<MainPage />);

    expect(screen.getByText('3/5')).toBeInTheDocument();
  });

  it('завантажує документ game/main', () => {
    useFetch.mockReturnValue({ data: null, loading: true, error: '' });
    renderWithRouter(<MainPage />);

    expect(useFetch).toHaveBeenCalledWith('game/main');
  });

  it('показує стандартні вимоги, поки дані не прийшли', () => {
    useFetch.mockReturnValue({ data: null, loading: true, error: '' });
    renderWithRouter(<MainPage />);

    expect(screen.getByText('RAM: 2 ГБ')).toBeInTheDocument();
  });

  it('показує постійні елементи сторінки', () => {
    useFetch.mockReturnValue({ data: game, loading: false, error: '' });
    renderWithRouter(<MainPage />);

    expect(screen.getByRole('heading', { name: 'Опис:' })).toBeInTheDocument();
    expect(screen.getByText('Windows')).toBeInTheDocument();
    expect(
      screen.getByText('Ви увійшли як: test@gmail.com')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Підтримати автора' })
    ).toBeInTheDocument();
  });

  it('обидві кнопки Download ведуть на сторінку завантаження', () => {
    useFetch.mockReturnValue({ data: game, loading: false, error: '' });
    renderWithRouter(<MainPage />);

    const links = screen.getAllByRole('link', { name: /Download/ });

    expect(links).toHaveLength(2);
    links.forEach((link) => {
      expect(link).toHaveAttribute('href', '/download');
    });
  });
});
