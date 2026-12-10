import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import Button from './Button';

describe('Button', () => {
  it('показує текст і за замовчуванням має type="button"', () => {
    render(<Button>Натисни</Button>);
    const button = screen.getByRole('button', { name: 'Натисни' });
    expect(button).toHaveAttribute('type', 'button');
  });

  it('приймає type="submit"', () => {
    render(<Button type="submit">Відправити</Button>);
    expect(screen.getByRole('button', { name: 'Відправити' })).toHaveAttribute(
      'type',
      'submit'
    );
  });

  it('викликає onClick при кліку', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Клік</Button>);

    await user.click(screen.getByRole('button', { name: 'Клік' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('не реагує на клік, коли вимкнена', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Вимкнена
      </Button>
    );

    const button = screen.getByRole('button', { name: 'Вимкнена' });
    await user.click(button);

    expect(button).toBeDisabled();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('з параметром to стає посиланням', () => {
    render(
      <MemoryRouter>
        <Button to="/main">Перейти</Button>
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: 'Перейти' })).toHaveAttribute(
      'href',
      '/main'
    );
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('за замовчуванням має білий варіант без додаткових класів', () => {
    render(<Button>Звичайна</Button>);
    const button = screen.getByRole('button');

    expect(button.className).toMatch(/outlineWhite/);
    expect(button.className).not.toMatch(/block/);
    expect(button.className).not.toMatch(/tech/);
    expect(button.className).not.toMatch(/rounded/);
    expect(button.className).not.toMatch(/large/);
  });

  it('додає класи варіанта та модифікаторів', () => {
    render(
      <Button variant="red" block tech rounded large>
        Червона
      </Button>
    );
    const className = screen.getByRole('button').className;

    expect(className).toMatch(/red/);
    expect(className).toMatch(/block/);
    expect(className).toMatch(/tech/);
    expect(className).toMatch(/rounded/);
    expect(className).toMatch(/large/);
  });
});
