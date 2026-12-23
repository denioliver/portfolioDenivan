import { useCallback, useEffect, useState } from "react";
import type { Engine } from "@tsparticles/engine";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import styled from 'styled-components';
import { particlesConfig } from '../utils/animations';

// 🌌 Container fixo cobrindo a viewport inteira, atrás de todas as seções.
// As seções usam fundo translúcido para o efeito aparecer de forma
// consistente na página toda, não só no hero.
const ParticlesContainer = styled.div`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  
  canvas {
    position: absolute !important;
    top: 0;
    left: 0;
    width: 100% !important;
    height: 100% !important;
  }
`;

interface ParticlesBackgroundProps {
  id?: string;
}

/**
 * 🎆 Componente de fundo animado com partículas interativas
 * 
 * Características:
 * - Rede de pontos conectados que reagem ao mouse
 * - Performance otimizada com TSParticles Slim
 * - Cores que combinam com o tema do portfólio
 * - Responsivo e não interfere na navegação
 */
export const ParticlesBackground = ({ id = "tsparticles" }: ParticlesBackgroundProps) => {
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Respeita quem prefere menos movimento: sem animação de fundo.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    void initParticlesEngine(async (engine: Engine) => {
      await loadSlim(engine);
    }).then(() => setInitialized(true));
  }, []);

  // ✅ Callback quando as partículas estão carregadas
  const particlesLoaded = useCallback(async (container: unknown) => {
    console.log("✨ Particles carregadas com sucesso!", container);
  }, []);

  return initialized ? (
    <ParticlesContainer>
      <Particles
        id={id}
        particlesLoaded={particlesLoaded}
        options={particlesConfig}
      />
    </ParticlesContainer>
  ) : null;
};
