import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { lightTheme, darkTheme } from './styles/theme';
import { GlobalStyles } from './styles/GlobalStyles';
import { HeaderSimple } from './components/HeaderSimple';
import { HomeSimple } from './components/HomeSimple';
import { AboutSimple } from './components/AboutSimple';
import { ProjectsSimple } from './components/ProjectsSimple';
import { ContactSimple } from './components/ContactSimple';
import { Footer } from './components/Footer';
import { ParticlesBackground } from './components/ParticlesBackground';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { AuthProvider } from './hooks/useAuth';
import { ThemeContextProvider, useTheme } from './contexts/ThemeContext';
import { setupFirestoreCollections } from './scripts/setupFirestore';
import { I18nWrapper } from './components/I18nWrapper';
import './i18n/i18n'; // Importar configuração do i18n

const Login = lazy(() =>
  import('./pages/Login').then((module) => ({ default: module.Login }))
);
const Dashboard = lazy(() =>
  import('./pages/DashboardSimple').then((module) => ({ default: module.Dashboard }))
);

function App() {
  return (
    <ThemeContextProvider>
      <AppContent />
    </ThemeContextProvider>
  );
}

function AppContent() {
  const { isDark, toggleTheme } = useTheme();

  // Selecionar tema baseado no estado
  const currentTheme = isDark ? darkTheme : lightTheme;

  useEffect(() => {
    // 🔧 Disponibilizar função de setup do Firestore globalmente
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).setupFirestore = setupFirestoreCollections;
    console.log('🔧 Para configurar as coleções do Firebase, execute no console: setupFirestore()');
  }, []);

  // 🏠 Componente da página principal
  const HomePage = () => (
    <>
      {/* 🌌 Fundo de partículas fixo atrás de todas as seções */}
      <ParticlesBackground />
      <HeaderSimple />
      <main>
        <section id="home">
          <HomeSimple />
        </section>
        <section id="about">
          <AboutSimple />
        </section>
        <section id="projects">
          <ProjectsSimple />
        </section>
        <section id="contact">
          <ContactSimple />
        </section>
      </main>
      <Footer />
    </>
  );

  return (
    <I18nWrapper>
      <Router>
        <AuthProvider>
          <ThemeProvider theme={currentTheme}>
            <GlobalStyles theme={currentTheme} />

            {/* 🔀 Sistema de Rotas */}
            <Suspense fallback={<div>Carregando...</div>}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<Login />} />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </Suspense>
          </ThemeProvider>
        </AuthProvider>
      </Router>
    </I18nWrapper>
  );
}

export default App;
