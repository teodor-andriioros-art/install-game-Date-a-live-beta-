import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AuthCard from './AuthCard';

describe('AuthCard', () => {
  it('показує назву сайту та заголовок картки', () => {
    render(<AuthCard title="Реєстрація" />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Date a Live Betta 1.0' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Реєстрація' })
    ).toBeInTheDocument();
  });

  it('показує підказку, вміст і нижній текст', () => {
    render(
      <AuthCard title="Вхід" hint="Це підказка" footer="Це нижній текст">
        <button>Вміст картки</button>
      </AuthCard>
    );

    expect(screen.getByText('Це підказка')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Вміст картки' })).toBeVisible();
    expect(screen.getByText('Це нижній текст')).toBeInTheDocument();
  });

  it('не показує підказку й нижній текст, якщо вони не передані', () => {
    render(<AuthCard title="Вхід" />);

    expect(screen.queryByText('Це підказка')).not.toBeInTheDocument();
    expect(screen.queryByText('Це нижній текст')).not.toBeInTheDocument();
  });
});
