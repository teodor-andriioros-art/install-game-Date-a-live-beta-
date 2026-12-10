import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SystemRequirements from './SystemRequirements';

describe('SystemRequirements', () => {
  it('показує стандартні вимоги, якщо дані не передані', () => {
    render(<SystemRequirements />);

    expect(screen.getByText('Мінімальні системні вимоги:')).toBeInTheDocument();
    expect(
      screen.getByText('64-bit процесор (2 ядра, 2 ГГц)')
    ).toBeInTheDocument();
    expect(screen.getByText('RAM: 2 ГБ')).toBeInTheDocument();
    expect(screen.getByText('Місце на диску: 5 ГБ')).toBeInTheDocument();
  });

  it('показує вимоги, передані через props', () => {
    render(<SystemRequirements cpu="8 ядер" ram="RAM: 16 ГБ" disk="50 ГБ" />);

    expect(screen.getByText('8 ядер')).toBeInTheDocument();
    expect(screen.getByText('RAM: 16 ГБ')).toBeInTheDocument();
    expect(screen.getByText('50 ГБ')).toBeInTheDocument();
    expect(screen.queryByText('RAM: 2 ГБ')).not.toBeInTheDocument();
  });
});
