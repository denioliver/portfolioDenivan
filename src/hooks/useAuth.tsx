import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth, firebaseReady } from '../services/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  // false quando o build saiu sem as variáveis VITE_FIREBASE_*: o site
  // público funciona normalmente, só o admin/login fica indisponível.
  firebaseAvailable: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  firebaseAvailable: false,
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [firebaseAvailable, setFirebaseAvailable] = useState(false);

  useEffect(() => {
    // Sem config do Firebase, auth é null e onAuthStateChanged(null) lança
    // TypeError, derrubando o app inteiro após o primeiro render (tela
    // branca). Aguardamos a inicialização (variáveis do build ou
    // auto-configuração do Hosting) e, se ela falhar, seguimos sem
    // usuário: público ok, admin off.
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    firebaseReady.then((ready) => {
      if (cancelled) return;
      setFirebaseAvailable(ready && auth !== null);
      if (!ready || !auth) {
        setUser(null);
        setLoading(false);
        return;
      }
      try {
        unsubscribe = onAuthStateChanged(auth, (user) => {
          setUser(user);
          setLoading(false);
        });
      } catch (err) {
        console.error('Erro ao observar estado de autenticação:', err);
        setUser(null);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, []);

  const value = {
    user,
    loading,
    firebaseAvailable,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
