import { act, renderHook } from '@testing-library/react';
import { addDoc, setDoc } from 'firebase/firestore';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import usePost from './usePost';

vi.mock('../firebase', () => ({ db: {} }));
vi.mock('firebase/firestore', () => ({
  addDoc: vi.fn(),
  collection: vi.fn(() => 'collection-ref'),
  doc: vi.fn(() => 'doc-ref'),
  setDoc: vi.fn(),
}));

describe('usePost', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('на початку нічого не завантажується й помилки немає', () => {
    const { result } = renderHook(() => usePost());

    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe('');
  });

  it('зберігає документ із заданим id', async () => {
    setDoc.mockResolvedValue();
    const { result } = renderHook(() => usePost());
    let saved;

    await act(async () => {
      saved = await result.current.post('users', { email: 'a@a.com' }, 'uid1');
    });

    expect(setDoc).toHaveBeenCalledWith('doc-ref', { email: 'a@a.com' });
    expect(saved).toEqual({ id: 'uid1', email: 'a@a.com' });
    expect(result.current.loading).toBe(false);
  });

  it('створює документ з автоматичним id, якщо id не задано', async () => {
    addDoc.mockResolvedValue({ id: 'auto-id' });
    const { result } = renderHook(() => usePost());
    let saved;

    await act(async () => {
      saved = await result.current.post('downloads', { file: 'Download 1' });
    });

    expect(addDoc).toHaveBeenCalledWith('collection-ref', {
      file: 'Download 1',
    });
    expect(saved).toEqual({ id: 'auto-id', file: 'Download 1' });
  });

  it('записує помилку й кидає її далі, якщо збереження не вдалось', async () => {
    setDoc.mockRejectedValue(new Error('denied'));
    const { result } = renderHook(() => usePost());

    await act(async () => {
      await expect(
        result.current.post('users', { email: 'a@a.com' }, 'uid1')
      ).rejects.toThrow('denied');
    });

    expect(result.current.error).toBe('Не вдалося зберегти дані у Firebase');
    expect(result.current.loading).toBe(false);
  });
});
