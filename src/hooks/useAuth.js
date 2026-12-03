import { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from '../firebase';
import usePost from './usePost';

const STORAGE_KEY = 'user';

function readUser() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function getAuthMessage(code) {
  if (code === 'auth/email-already-in-use') {
    return 'Користувач з такою поштою вже існує';
  }
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found'
  ) {
    return 'Невірна пошта або пароль';
  }
  if (code === 'auth/weak-password') {
    return 'Пароль занадто слабкий (мінімум 6 символів)';
  }
  if (code === 'auth/invalid-email') {
    return 'Некоректна електронна пошта';
  }
  if (code === 'auth/network-request-failed') {
    return 'Немає з’єднання з Firebase. Перевірте інтернет.';
  }
  return 'Помилка авторизації. Спробуйте ще раз.';
}

export default function useAuth() {
  const [user, setUser] = useState(readUser);
  const { post } = usePost();

  function saveUser(newUser) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
  }

  async function register(email, password) {
    let credential;

    try {
      credential = await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      throw new Error(getAuthMessage(err.code), { cause: err });
    }

    // Профіль користувача зберігаємо ще й в базі Firestore (колекція users)
    try {
      await post(
        'users',
        { email, createdAt: new Date().toISOString() },
        credential.user.uid
      );
    } catch (err) {
      console.error('Профіль не збережено:', err);
    }

    saveUser({ id: credential.user.uid, email: credential.user.email });
  }

  async function login(email, password) {
    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      saveUser({ id: credential.user.uid, email: credential.user.email });
    } catch (err) {
      throw new Error(getAuthMessage(err.code), { cause: err });
    }
  }

  function loginAsGuest() {
    saveUser({ id: null, email: '', guest: true });
  }

  async function logout() {
    await signOut(auth);
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  return { user, register, login, loginAsGuest, logout };
}
