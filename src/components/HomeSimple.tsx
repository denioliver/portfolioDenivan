import styled, { keyframes } from 'styled-components';
import { useTranslation } from 'react-i18next';
import { AnimatedCube } from './AnimatedCube';
import { ParticlesBackground } from './ParticlesBackground';

const HomeContainer = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: stretch;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-family: 'Space Grotesk', 'Inter', sans-serif;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch; /* Permite que as seções ocupem a largura total */
  }

  @media (max-width: 480px) {
    align-items: center;
  }
`;

// 🎯 Container do cubo - posicionado entre as seções
const CubeContainer = styled.div`
  /* Desktop: Absoluto entre as seções, sem acompanhar scroll */
  position: absolute;
  top: 50%;
  left: 65%;
  transform: translate(-50%, -50%);
  z-index: 10;
  pointer-events: auto;
  
  /* Esconde o cubo principal em mobile */
  @media (max-width: 768px) {
    display: none;
  }
  
  /* Mobile: Cubo específico para mobile */
  &.mobile-cube {
    /* Desktop: Esconde o cubo mobile */
    @media (min-width: 769px) {
      display: none;
    }
    
    @media (max-width: 768px) {
      /* Mobile: Posicionado dentro da LeftSection, próximo ao botão */
      position: static;
      display: flex;
      justify-content: center;
      margin: -60px;
      transform: none;
      z-index: 5;
      pointer-events: auto;
    }
  }
`;

// 📱 Seção esquerda - Conteúdo textual (65% da tela)
const LeftSection = styled.div`
  flex: 0 0 65%;
  background: ${({ theme }) => theme.colors.gradient};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 3rem 4rem 3rem 3rem;
  margin: 80px 20px 20px 20px;
  border-radius: 20px;
  position: relative;
  z-index: 1;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${({ theme }) => theme.colors.card};
    opacity: 0.9;
    z-index: -1;
    border-radius: 20px;
  }

  @media (max-width: 1200px) {
    padding: 2.5rem 3rem;
  }

  @media (max-width: 768px) {
    flex: 1; /* Ocupa toda a largura no mobile */
    width: 100%;
    padding: 3rem 2rem;
    text-align: center;
    align-items: center;
  }

  @media (max-width: 480px) {
    padding: 2rem 1.5rem;
  }
`;

// 🎯 Seção direita - Área escura (35% da tela)
const RightSection = styled.div`
  flex: 0 0 35%;
  background: ${({ theme }) => theme.colors.surface};
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 2rem;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(
      ellipse at center,
      ${({ theme }) => theme.colors.primary}05 0%,
      ${({ theme }) => theme.colors.accent}03 50%,
      transparent 80%
    );
    pointer-events: none;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(0.75); }
`;

const InteractionText = styled.div`
  max-width: 310px;
  padding: 2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: 'Poppins', sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  text-align: center;
  position: relative;
  z-index: 2;

  strong {
    display: block;
    margin-bottom: 1rem;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}, ${({ theme }) => theme.colors.accent});
    background-size: 200% 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.15rem;
    font-weight: 800;
    animation: ${gradientShift} 5s ease infinite;
  }

  span {
    display: block;
    margin-top: 0.75rem;
    font-weight: 600;

    &::before {
      content: '';
      display: inline-block;
      width: 8px;
      height: 8px;
      margin-right: 0.65rem;
      border-radius: 50%;
      vertical-align: 0.08em;
      box-shadow: 0 0 12px currentColor;
    }
  }

  span:nth-child(2) {
    color: ${({ theme }) => theme.colors.primary};
  }

  span:nth-child(3) {
    color: ${({ theme }) => theme.colors.secondary};
  }

  span:nth-child(4) {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Greeting = styled.div`
  font-size: 1.2rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Poppins', sans-serif;

  &::before {
    content: '👋';
    font-size: 1.4rem;
  }

  @media (max-width: 768px) {
    justify-content: center;
    font-size: 1.1rem;
    margin-top: 2rem; /* Adiciona espaço no topo para mobile */
  }
`;

const AvailabilityBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  width: fit-content;
  margin-bottom: 1.25rem;
  padding: 0.55rem 0.9rem;
  border: 1px solid ${({ theme }) => theme.colors.secondary}55;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.secondary}12;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.035em;
  text-transform: uppercase;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.secondary};
    animation: ${pulse} 1.8s ease-in-out infinite;
  }

  @media (max-width: 768px) {
    margin: 0 auto 1.25rem;
  }
`;

// 💫 Título principal com fonte chamativa
const MainTitle = styled.h1`
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 800;
  margin: 0.5rem 0 0.8rem 0;
  font-family: 'Space Grotesk', sans-serif;
  background: linear-gradient(90deg, ${({ theme }) => theme.colors.text}, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}, ${({ theme }) => theme.colors.text});
  background-size: 300% 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${gradientShift} 8s ease infinite;
  line-height: 1.1;
  letter-spacing: -0.02em;
  text-shadow: 0 2px 10px ${({ theme }) => theme.colors.shadow};
  
  .highlight {
    background: linear-gradient(135deg, #ffd700, #ffeb3b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const SubTitle = styled.h2`
  font-size: clamp(1.35rem, 2.7vw, 2.1rem);
  font-weight: 700;
  margin: 0 0 1.5rem 0;
  font-family: 'Space Grotesk', sans-serif;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.2;
  letter-spacing: -0.01em;
  text-shadow: 0 1px 5px ${({ theme }) => theme.colors.shadow};

  @media (max-width: 768px) {
    text-align: center;
    margin-bottom: 1rem;
  }
`;

const Description = styled.p`
  font-size: clamp(1rem, 2vw, 1.2rem);
  line-height: 1.7;
  margin: 1.5rem 0 2.5rem;
  max-width: 480px;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  font-family: 'Poppins', sans-serif;
  letter-spacing: -0.005em;

  &::before {
    content: '';
    display: inline-block;
    width: 3px;
    height: 1.25em;
    margin-right: 0.75rem;
    vertical-align: -0.25em;
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.gradient};
  }

  @media (max-width: 768px) {
    margin: 1.5rem auto 2.5rem;
    text-align: center;
    max-width: 100%;
  }
`;

const Location = styled.p`
  margin: -1.5rem 0 2.5rem;
  color: ${({ theme }) => theme.colors.secondary};
  font-weight: 600;

  @media (max-width: 768px) {
    margin: -1rem auto 2rem;
    text-align: center;
  }
`;

const CTAContainer = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const Button = styled.button`
  background: ${({ theme }) => theme.colors.gradient};
  color: white;
  border: 2px solid transparent;
  padding: 1rem 2.5rem;
  font-size: 1rem;
  font-weight: 600;
  font-family: 'Space Grotesk', sans-serif;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  backdrop-filter: blur(15px);
  box-shadow: 0 4px 15px ${({ theme }) => theme.colors.shadow};

  &:hover {
    background: ${({ theme }) => theme.colors.gradient};
    transform: translateY(-2px);
    box-shadow: 0 10px 30px ${({ theme }) => theme.colors.primary}40;
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    padding: 0.9rem 2rem;
    font-size: 0.95rem;
    margin: 0 auto;
    display: block;
  }

  @media (max-width: 480px) {
    padding: 0.8rem 1.5rem;
    font-size: 0.9rem;
    margin: 0 auto;
  }
`;

const ResumeLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  border: 2px solid ${({ theme }) => theme.colors.border};
  padding: 1rem 2.5rem;
  font-size: 1rem;
  font-weight: 600;
  font-family: 'Space Grotesk', sans-serif;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.8px;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.primary}12;
  }

  @media (max-width: 768px) {
    padding: 0.9rem 2rem;
    font-size: 0.95rem;
  }
`;

export const HomeSimple = () => {
  const { t } = useTranslation();
  const resumePath = '/curriculo.pdf';

  // 🎯 Scroll suave para a seção de projetos
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <HomeContainer>
      {/* 🌌 Fundo de partículas animadas */}
      <ParticlesBackground />

      {/* 🎯 Cubo posicionado entre as seções no desktop */}
      <CubeContainer>
        <AnimatedCube />
      </CubeContainer>

      {/* ✨ Layout Split-Screen */}
      <LeftSection>
        <Greeting>{t('home.greeting')}</Greeting>
        <MainTitle>{t('home.name')}</MainTitle>
        <SubTitle>{t('home.title')}</SubTitle>
        <Description>
          {t('home.description')}
        </Description>
        <Location>{t('home.location')}</Location>
        <AvailabilityBadge>{t('home.availability')}</AvailabilityBadge>
        <CTAContainer>
          <Button onClick={scrollToProjects}>{t('home.cta.projects')}</Button>
          <ResumeLink
            href={resumePath}
            download="CV_Denivan_Oliveira_FullStack.pdf"
          >
            {t('home.cta.resume')}
          </ResumeLink>
        </CTAContainer>
      </LeftSection>

      <RightSection>
        <InteractionText>
          <strong>{t('home.cubeInteraction.greeting')}</strong>
          <span>{t('home.cubeInteraction.instructions.hover')}</span>
          <span>{t('home.cubeInteraction.instructions.drag')}</span>
          <span>{t('home.cubeInteraction.instructions.doubleClick')}</span>
        </InteractionText>
      </RightSection>
    </HomeContainer>
  );
};
