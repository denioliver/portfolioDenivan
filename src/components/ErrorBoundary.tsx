import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

// Última linha de defesa: qualquer erro de runtime inesperado mostra esta
// tela com botão de recarregar, em vez de deixar o site em branco.
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Erro inesperado na interface:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            padding: '2rem',
            textAlign: 'center',
            fontFamily: "'Inter', sans-serif",
            background: '#0a0a0f',
            color: '#e2e8f0',
          }}
        >
          <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Algo deu errado ao carregar a página.</h1>
          <p style={{ margin: 0, opacity: 0.8 }}>Recarregue para tentar novamente.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              padding: '0.8rem 1.5rem',
              borderRadius: '10px',
              border: 'none',
              background: '#8b7cf8',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Recarregar
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
