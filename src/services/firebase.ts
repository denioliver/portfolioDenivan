import { initializeApp, getApps, type FirebaseOptions, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

// Configuração do Firebase (preenchida via Vite - import.meta.env)
const envConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Verifica se temos uma API key plausível antes de inicializar
const hasValidApiKey = (config: FirebaseOptions) =>
  typeof config.apiKey === 'string' &&
  config.apiKey.trim() !== '' &&
  !config.apiKey.includes('your_');

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

const initialize = (config: FirebaseOptions): boolean => {
  try {
    app = getApps()[0] ?? initializeApp(config);
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);
    console.log('✅ Firebase inicializado com sucesso');
    return true;
  } catch (err) {
    // Em caso de erro na inicialização, mostramos no console e não deixamos a aplicação travar
    console.error('Erro ao inicializar o Firebase:', err);
    app = null;
    auth = null;
    db = null;
    storage = null;
    return false;
  }
};

// true somente quando o Firebase inicializou de verdade. Builds sem as
// variáveis VITE_FIREBASE_* (ex.: GitHub Actions sem secrets configurados)
// tentam a auto-configuração do Firebase Hosting abaixo; se ela também
// falhar, auth/db/storage ficam nulos: a parte pública do site deve
// renderizar normalmente e só o admin/login fica indisponível. NUNCA chamar
// funções do Firebase (onAuthStateChanged, collection, ref...) sem aguardar
// `firebaseReady` e checar isto antes — passar null lança TypeError e
// derruba o React inteiro (tela branca).
let isFirebaseConfigured = false;

if (hasValidApiKey(envConfig)) {
  isFirebaseConfigured = initialize(envConfig);
}

// Sem variáveis no build (deploy automático do GitHub Actions), buscamos a
// config web pública que o próprio Firebase Hosting serve em
// /__/firebase/init.json (URL reservada do Hosting, mesma origem). Assim o
// admin/login funciona no site publicado sem commitar valores de config,
// sem depender de secrets/vars do repositório e sem expor segredo nenhum:
// a config web do Firebase é identificador público do cliente por design.
// Quem usa auth/db/storage deve aguardar esta promise antes.
export const firebaseReady: Promise<boolean> = isFirebaseConfigured
  ? Promise.resolve(true)
  : (async () => {
      if (typeof window === 'undefined') return false;
      try {
        const response = await fetch('/__/firebase/init.json');
        if (!response.ok) return false;
        const config = (await response.json()) as FirebaseOptions;
        if (!hasValidApiKey(config) || !config.projectId || !config.appId) {
          return false;
        }
        isFirebaseConfigured = initialize({
          apiKey: config.apiKey,
          authDomain: config.authDomain,
          projectId: config.projectId,
          storageBucket: config.storageBucket,
          messagingSenderId: config.messagingSenderId,
          appId: config.appId,
        });
        return isFirebaseConfigured;
      } catch (err) {
        console.warn(
          '⚠️ Firebase não inicializado: sem variáveis VITE_FIREBASE_* no build e auto-configuração do Hosting indisponível. Recursos (auth/firestore/storage) desativados.',
          err
        );
        return false;
      }
    })();

export const FIREBASE_UNAVAILABLE_MESSAGE =
  'Admin indisponível neste deploy: o Firebase não foi configurado (variáveis VITE_FIREBASE_* ausentes no build). A parte pública do portfólio segue funcionando.';

export { auth, db, storage, isFirebaseConfigured };
export default app;
