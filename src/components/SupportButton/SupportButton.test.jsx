import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SupportButton from './SupportButton';

describe('SupportButton', () => {
  it('показує кнопку «Підтримати автора»', () => {
    render(<SupportButton />);
    expect(
      screen.getByRole('button', { name: 'Підтримати автора' })
    ).toBeInTheDocument();
  });
});
