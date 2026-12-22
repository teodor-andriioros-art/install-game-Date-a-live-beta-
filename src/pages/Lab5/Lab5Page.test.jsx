import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '../../test/renderWithRouter';
import Lab5Page from './Lab5Page';

describe('Lab5Page', () => {
  it('показує банер', () => {
    renderWithRouter(<Lab5Page />);
    expect(
      screen.getByRole('heading', { name: 'ГЕЙМПЛЕЙ' })
    ).toBeInTheDocument();
  });

  it('має посилання «На головну»', () => {
    renderWithRouter(<Lab5Page />);

    expect(screen.getByRole('link', { name: 'На головну' })).toHaveAttribute(
      'href',
      '/main'
    );
  });
});
