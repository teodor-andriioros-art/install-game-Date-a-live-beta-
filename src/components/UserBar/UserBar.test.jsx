import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import useAuth from '../../hooks/useAuth';
import UserBar from './UserBar';

vi.mock('../../hooks/useAuth', () => ({ default: vi.fn() }));

function renderBar() {
  return render(
    <MemoryRouter initialEntries={['/main']}>
      <Routes>
        <Route path="/main" element={<UserBar />} />
        <Route path="/login" element={<p>СТОРІНКА ВХОДУ</p>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('UserBar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('нічого не показує, якщо користувача немає', () => {
    useAuth.mockReturnValue({ user: null, logout: vi.fn() });
    const { container } = renderBar();

    expect(container).toBeEmptyDOMElement();
  });

  it('показує пошту користувача', () => {
    useAuth.mockReturnValue({
      user: { id: '1', email: 'test@gmail.com' },
      logout: vi.fn(),
    });
    renderBar();

    expect(
      screen.getByText('Ви увійшли як: test@gmail.com')
    ).toBeInTheDocument();
  });

  it('показує «гість» для гостя', () => {
    useAuth.mockReturnValue({
      user: { id: null, email: '', guest: true },
      logout: vi.fn(),
    });
    renderBar();

    expect(screen.getByText('Ви увійшли як: гість')).toBeInTheDocument();
  });

  it('кнопка «Вийти» викликає logout і відкриває сторінку входу', async () => {
    const user = userEvent.setup();
    const logout = vi.fn();
    useAuth.mockReturnValue({
      user: { id: '1', email: 'test@gmail.com' },
      logout,
    });
    renderBar();

    await user.click(screen.getByRole('button', { name: 'Вийти' }));

    expect(logout).toHaveBeenCalledTimes(1);
    expect(screen.getByText('СТОРІНКА ВХОДУ')).toBeInTheDocument();
  });
});
