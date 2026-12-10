import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TextField from './TextField';

describe('TextField', () => {
  it('показує поле з placeholder і передає йому props', () => {
    render(<TextField type="password" placeholder="Пароль" />);
    const input = screen.getByPlaceholderText('Пароль');

    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'password');
  });

  it('показує іконку зліва', () => {
    render(<TextField icon={<span data-testid="left-icon" />} />);
    expect(screen.getByTestId('left-icon')).toBeInTheDocument();
  });

  it('показує іконку справа, якщо вона передана', () => {
    render(<TextField trailingIcon={<span data-testid="right-icon" />} />);
    expect(screen.getByTestId('right-icon')).toBeInTheDocument();
  });

  it('не показує іконку справа, якщо вона не передана', () => {
    render(<TextField placeholder="Пошта" />);
    expect(screen.queryByTestId('right-icon')).not.toBeInTheDocument();
  });

  it('викликає onChange при введенні тексту', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TextField placeholder="Пошта" onChange={onChange} />);

    await user.type(screen.getByPlaceholderText('Пошта'), 'abc');

    expect(onChange).toHaveBeenCalledTimes(3);
  });
});
