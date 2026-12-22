import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Stars from './Stars';

describe('Stars', () => {
  it('за замовчуванням показує рейтинг 4.5', () => {
    render(<Stars />);
    const stars = screen.getAllByText('★');

    expect(screen.getByText('4.5/5')).toBeInTheDocument();
    expect(stars).toHaveLength(5);
    expect(stars[3].className).toMatch(/full/);
    expect(stars[4].className).toMatch(/half/);
  });

  it('показує рейтинг із props', () => {
    render(<Stars value={2} />);
    const stars = screen.getAllByText('★');

    expect(screen.getByText('2/5')).toBeInTheDocument();
    expect(stars[0].className).toMatch(/full/);
    expect(stars[1].className).toMatch(/full/);
    expect(stars[2].className).toMatch(/empty/);
    expect(stars[4].className).toMatch(/empty/);
  });

  it('усі зірки порожні при рейтингу 0', () => {
    render(<Stars value={0} />);
    const stars = screen.getAllByText('★');

    stars.forEach((star) => {
      expect(star.className).toMatch(/empty/);
    });
  });

  it('усі зірки повні при рейтингу 5', () => {
    render(<Stars value={5} />);
    const stars = screen.getAllByText('★');

    stars.forEach((star) => {
      expect(star.className).toMatch(/full/);
    });
  });

  it('половинка для 3.5', () => {
    render(<Stars value={3.5} />);
    const stars = screen.getAllByText('★');

    expect(stars[2].className).toMatch(/full/);
    expect(stars[3].className).toMatch(/half/);
    expect(stars[4].className).toMatch(/empty/);
  });
});
