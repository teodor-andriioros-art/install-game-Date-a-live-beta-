import { act, renderHook } from '@testing-library/react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import useAuth from './useAuth';

const { mockPost } = vi.hoisted(() => ({ mockPost: vi.fn() }));

vi.mock('../firebase', () => ({ auth: {} }));
vi.mock('./usePost', () => ({ default: () => ({ post: mockPost }) }));
vi.mock('firebase/auth', () => ({
  createUserWithEmailAndPassword: vi.fn(),
  signInWithEmailAndPassword: vi.fn(),
  signOut: vi.fn(),
}));

describe('useAuth', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  describe('початковий стан', () => {
    it('користувача немає, якщо localStorage порожній', () => {
      const { result } = renderHook(() => useAuth());
      expect(result.current.user).toBeNull();
    });

    it('бере користувача з localStorage', () => {
      localStorage.setItem(
        'user',
        JSON.stringify({ id: '1', email: 'a@a.com' })
      );
      const { result } = renderHook(() => useAuth());

      expect(result.current.user).toEqual({ id: '1', email: 'a@a.com' });
    });

    it('ігнорує пошкоджені дані в localStorage', () => {
      localStorage.setItem('user', '{пошкоджено');
      const { result } = renderHook(() => useAuth());

      expect(result.current.user).toBeNull();
    });
  });

  describe('register', () => {
    it('створює користувача, зберігає профіль і запам’ятовує вхід', async () => {
      createUserWithEmailAndPassword.mockResolvedValue({
        user: { uid: 'uid1', email: 'new@gmail.com' },
      });
      mockPost.mockResolvedValue({});
      const { result } = renderHook(() => useAuth());

      await act(async () => {
        await result.current.register('new@gmail.com', '123456');
      });

      expect(createUserWithEmailAndPassword).toHaveBeenCalledWith(
        expect.anything(),
        'new@gmail.com',
        '123456'
      );
      expect(mockPost).toHaveBeenCalledWith(
        'users',
        expect.objectContaining({ email: 'new@gmail.com' }),
        'uid1'
      );
      expect(result.current.user).toEqual({
        id: 'uid1',
        email: 'new@gmail.com',
      });
      expect(JSON.parse(localStorage.getItem('user'))).toEqual({
        id: 'uid1',
        email: 'new@gmail.com',
      });
    });

    it('виконує вхід, навіть якщо профіль не збережено', async () => {
      const consoleError = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      createUserWithEmailAndPassword.mockResolvedValue({
        user: { uid: 'uid1', email: 'new@gmail.com' },
      });
      mockPost.mockRejectedValue(new Error('denied'));
      const { result } = renderHook(() => useAuth());

      await act(async () => {
        await result.current.register('new@gmail.com', '123456');
      });

      expect(result.current.user).toEqual({
        id: 'uid1',
        email: 'new@gmail.com',
      });
      expect(consoleError).toHaveBeenCalled();
      consoleError.mockRestore();
    });

    it.each([
      ['auth/email-already-in-use', 'Користувач з такою поштою вже існує'],
      ['auth/weak-password', 'Пароль занадто слабкий (мінімум 6 символів)'],
      ['auth/invalid-email', 'Некоректна електронна пошта'],
      [
        'auth/network-request-failed',
        'Немає з’єднання з Firebase. Перевірте інтернет.',
      ],
      ['auth/something-else', 'Помилка авторизації. Спробуйте ще раз.'],
    ])('помилка %s дає зрозуміле повідомлення', async (code, message) => {
      createUserWithEmailAndPassword.mockRejectedValue({ code });
      const { result } = renderHook(() => useAuth());

      await act(async () => {
        await expect(
          result.current.register('a@a.com', '123456')
        ).rejects.toThrow(message);
      });

      expect(result.current.user).toBeNull();
      expect(mockPost).not.toHaveBeenCalled();
    });
  });

  describe('login', () => {
    it('входить і запам’ятовує користувача', async () => {
      signInWithEmailAndPassword.mockResolvedValue({
        user: { uid: 'uid2', email: 'old@gmail.com' },
      });
      const { result } = renderHook(() => useAuth());

      await act(async () => {
        await result.current.login('old@gmail.com', '123456');
      });

      expect(signInWithEmailAndPassword).toHaveBeenCalledWith(
        expect.anything(),
        'old@gmail.com',
        '123456'
      );
      expect(result.current.user).toEqual({
        id: 'uid2',
        email: 'old@gmail.com',
      });
      expect(JSON.parse(localStorage.getItem('user')).id).toBe('uid2');
    });

    it.each([
      'auth/invalid-credential',
      'auth/wrong-password',
      'auth/user-not-found',
    ])('помилка %s означає невірну пошту або пароль', async (code) => {
      signInWithEmailAndPassword.mockRejectedValue({ code });
      const { result } = renderHook(() => useAuth());

      await act(async () => {
        await expect(result.current.login('a@a.com', 'wrong')).rejects.toThrow(
          'Невірна пошта або пароль'
        );
      });

      expect(result.current.user).toBeNull();
    });
  });

  describe('loginAsGuest', () => {
    it('входить як гість', () => {
      const { result } = renderHook(() => useAuth());

      act(() => {
        result.current.loginAsGuest();
      });

      expect(result.current.user).toEqual({
        id: null,
        email: '',
        guest: true,
      });
      expect(JSON.parse(localStorage.getItem('user')).guest).toBe(true);
    });
  });

  describe('logout', () => {
    it('виходить і очищає localStorage', async () => {
      localStorage.setItem(
        'user',
        JSON.stringify({ id: '1', email: 'a@a.com' })
      );
      signOut.mockResolvedValue();
      const { result } = renderHook(() => useAuth());

      await act(async () => {
        await result.current.logout();
      });

      expect(signOut).toHaveBeenCalledTimes(1);
      expect(result.current.user).toBeNull();
      expect(localStorage.getItem('user')).toBeNull();
    });
  });
});
