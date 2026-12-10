import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '../../test/renderWithRouter';
import Hero from './Hero';

describe('Hero', () => {
  it('показує заголовок і опис', () => {
    renderWithRouter(<Hero />);

    expect(
      screen.getByRole('heading', { name: 'ГЕЙМПЛЕЙ' })
    ).toBeInTheDocument();
    expect(screen.getByText(/Досліджуй світ, бийся/)).toBeInTheDocument();
  });

  it('має кнопку Download, що веде на сторінку завантаження', () => {
    renderWithRouter(<Hero />);

    expect(screen.getByRole('link', { name: /Download/ })).toHaveAttribute(
      'href',
      '/download'
    );
  });

  it('має стрілки перемикання слайдів', () => {
    renderWithRouter(<Hero />);

    expect(
      screen.getByRole('button', { name: 'Попередній слайд' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Наступний слайд' })
    ).toBeInTheDocument();
  });
});
