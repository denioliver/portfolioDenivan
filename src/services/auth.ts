import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth, firebaseReady, FIREBASE_UNAVAILABLE_MESSAGE } from './firebase';

export const signIn = async (email: string, password: string) => {
  await firebaseReady;
  if (!auth) {
    throw new Error(FIREBASE_UNAVAILABLE_MESSAGE);
  }
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
};

export const logout = async () => {
  await firebaseReady;
  if (!auth) {
    return;
  }
  await signOut(auth);
};

export const getCurrentUser = async (): Promise<User | null> => {
  await firebaseReady;
  if (!auth) {
    return null;
  }
  const currentAuth = auth;
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(currentAuth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
};

export { onAuthStateChanged, auth };
