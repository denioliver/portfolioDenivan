import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth, FIREBASE_UNAVAILABLE_MESSAGE } from './firebase';

export const signIn = async (email: string, password: string) => {
  if (!auth) {
    throw new Error(FIREBASE_UNAVAILABLE_MESSAGE);
  }
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
};

export const logout = async () => {
  if (!auth) {
    return;
  }
  await signOut(auth);
};

export const getCurrentUser = (): Promise<User | null> => {
  if (!auth) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
};

export { onAuthStateChanged, auth };
