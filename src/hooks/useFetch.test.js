import { renderHook, waitFor } from '@testing-library/react';
import { getDoc } from 'firebase/firestore';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import useFetch from './useFetch';

vi.mock('../firebase', () => ({ db: {} }));
vi.mock('firebase/firestore', () => ({
  doc: vi.fn(() => 'doc-ref'),
  getDoc: vi.fn(),
}));

describe('useFetch', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('спочатку показує loading, потім дані з документа', async () => {
    getDoc.mockResolvedValue({
      exists: () => true,
      data: () => ({ title: 'Date a Live: Betta' }),
    });

    const { result } = renderHook(() => useFetch('game/main'));

    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBeNull();

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.data).toEqual({ title: 'Date a Live: Betta' });
    expect(result.current.error).toBe('');
  });

  it('повідомляє, якщо документа немає в базі', async () => {
    getDoc.mockResolvedValue({ exists: () => false });

    const { result } = renderHook(() => useFetch('game/main'));
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.data).toBeNull();
    expect(result.current.error).toBe('Дані не знайдено в базі');
  });

  it('повідомляє про помилку Firebase', async () => {
    getDoc.mockRejectedValue(new Error('network'));

    const { result } = renderHook(() => useFetch('game/main'));
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.data).toBeNull();
    expect(result.current.error).toBe('Не вдалося завантажити дані з Firebase');
  });

  it('не оновлює стан після розмонтування (успішна відповідь)', async () => {
    let resolve;
    getDoc.mockReturnValue(
      new Promise((r) => {
        resolve = r;
      })
    );

    const { result, unmount } = renderHook(() => useFetch('game/main'));
    unmount();
    resolve({ exists: () => true, data: () => ({ title: 'Пізно' }) });
    await new Promise((r) => setTimeout(r, 0));

    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(true);
  });

  it('не оновлює стан після розмонтування (помилка)', async () => {
    let reject;
    getDoc.mockReturnValue(
      new Promise((_, r) => {
        reject = r;
      })
    );

    const { result, unmount } = renderHook(() => useFetch('game/main'));
    unmount();
    reject(new Error('network'));
    await new Promise((r) => setTimeout(r, 0));

    expect(result.current.error).toBe('');
  });
});
