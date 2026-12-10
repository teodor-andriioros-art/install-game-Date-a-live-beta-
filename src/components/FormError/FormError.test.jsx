import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormError from './FormError';

describe('FormError', () => {
  it('нічого не показує, якщо повідомлення порожнє', () => {
    const { container } = render(<FormError message="" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('нічого не показує, якщо повідомлення не передано', () => {
    const { container } = render(<FormError />);
    expect(container).toBeEmptyDOMElement();
  });

  it('показує текст помилки', () => {
    render(<FormError message="Невірна пошта або пароль" />);
    expect(screen.getByText('Невірна пошта або пароль')).toBeInTheDocument();
  });
});
