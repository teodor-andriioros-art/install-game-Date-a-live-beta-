import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import useAuth from '../../hooks/useAuth';
import ProtectedRoute from './ProtectedRoute';

vi.mock('../../hooks/useAuth', () => ({ default: vi.fn() }));

function renderRoute() {
  return render(
    <MemoryRouter initialEntries={['/secret']}>
      <Routes>
        <Route
          path="/secret"
          element={
            <ProtectedRoute>
              <p>ЗАКРИТА СТОРІНКА</p>
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<p>СТОРІНКА ВХОДУ</p>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('ProtectedRoute', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('пускає на сторінку, якщо користувач увійшов', () => {
    useAuth.mockReturnValue({ user: { id: '1', email: 'test@gmail.com' } });
    renderRoute();

    expect(screen.getByText('ЗАКРИТА СТОРІНКА')).toBeInTheDocument();
    expect(screen.queryByText('СТОРІНКА ВХОДУ')).not.toBeInTheDocument();
  });

  it('перенаправляє на вхід, якщо користувача немає', () => {
    useAuth.mockReturnValue({ user: null });
    renderRoute();

    expect(screen.getByText('СТОРІНКА ВХОДУ')).toBeInTheDocument();
    expect(screen.queryByText('ЗАКРИТА СТОРІНКА')).not.toBeInTheDocument();
  });
});
