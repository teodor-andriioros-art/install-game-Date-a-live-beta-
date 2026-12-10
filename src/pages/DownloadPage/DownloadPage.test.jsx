import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '../../test/renderWithRouter';
import DownloadPage from './DownloadPage';

describe('DownloadPage', () => {
  it('показує іконку гри', () => {
    renderWithRouter(<DownloadPage />);
    expect(screen.getByAltText('Date a Live: Betta')).toBeInTheDocument();
  });

  it('показує дві кнопки завантаження', () => {
    renderWithRouter(<DownloadPage />);

    expect(
      screen.getByRole('button', { name: 'Download 1' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Download 2' })
    ).toBeInTheDocument();
  });

  it('показує блок реклами та кнопку підтримки автора', () => {
    renderWithRouter(<DownloadPage />);

    expect(screen.getByText('Реклама')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Підтримати автора' })
    ).toBeInTheDocument();
  });
});
