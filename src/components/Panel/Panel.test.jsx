import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Panel from './Panel';

describe('Panel', () => {
  it('показує вміст усередині', () => {
    render(<Panel>Вміст панелі</Panel>);
    expect(screen.getByText('Вміст панелі')).toBeInTheDocument();
  });

  it('має базовий клас panel', () => {
    render(<Panel>Текст</Panel>);
    const panel = screen.getByText('Текст');

    expect(panel.className).toMatch(/panel/);
    expect(panel.className).not.toMatch(/strong/);
  });

  it('додає клас strong для білої рамки', () => {
    render(<Panel strong>Текст</Panel>);
    expect(screen.getByText('Текст').className).toMatch(/strong/);
  });

  it('додає власний клас з props', () => {
    render(<Panel className="мій-клас">Текст</Panel>);
    expect(screen.getByText('Текст')).toHaveClass('мій-клас');
  });
});
