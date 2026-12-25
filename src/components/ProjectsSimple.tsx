import { useCallback, useEffect, useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { ProjectCard3D } from './ProjectCard3D';
import { ScrollReveal } from './ScrollReveal';
import { getProjects } from '../services/firestore';
import type { Project } from '../services/firestore';
import { FEATURED_PROJECTS, mergeFeaturedProjects } from '../data/featuredProjects';

// Função para carregar imagem local baseada no título do projeto
const getProjectImage = (title: string): string => {
  try {
    return new URL(`../assets/imgProjects/${title}.png`, import.meta.url).href;
  } catch {
    console.warn(`Imagem não encontrada para o projeto: ${title}`);
    return 'https://via.placeholder.com/400x300/1a1a1a/ffffff?text=Projeto';
  }
};

const ProjectsContainer = styled.section`
  min-height: 100vh;
  padding: 8rem 2rem 4rem;
  background: color-mix(in srgb, ${({ theme }) => theme.colors.surface} 82%, transparent);
  color: ${({ theme }) => theme.colors.text};
  position: relative;
  transition: all 0.3s ease;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(
      ellipse at center,
      rgba(29, 209, 161, 0.02) 0%,
      transparent 50%
    );
    pointer-events: none;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  overflow: visible;
`;

const Title = styled.h2`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  font-family: 'Inter', sans-serif;
  text-align: center;
  margin-bottom: 4rem;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #8b7cf8, #1dd1a1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  position: relative;
  overflow: visible;
  
  & > * {
    position: relative;
    z-index: 1;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled.div`
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 6px ${({ theme }) => theme.colors.shadow};

  &:hover {
    transform: translateY(-10px);
    background: ${({ theme }) => theme.colors.surface};
    box-shadow: 0 25px 50px ${({ theme }) => theme.colors.primary}20;
    border-color: ${({ theme }) => theme.colors.primary}30;
  }
`;

const CardWrapper = styled.div`
  position: relative;
  z-index: 1;
  transition: z-index 0s;
  
  &:hover {
    z-index: 999;
  }
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  grid-column: 1 / -1;
`;

const RetryButton = styled.button`
  margin-top: 1.5rem;
  padding: 0.8rem 1.5rem;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  font-weight: 700;
`;

const SkeletonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SkeletonCard = styled.div`
  min-height: 460px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  background: ${({ theme }) => theme.colors.card};
  animation: pulse 1.4s ease-in-out infinite;

  @keyframes pulse {
    0%, 100% { opacity: 0.55; }
    50% { opacity: 1; }
  }
`;

const PROJECT_PRESENTATION: Record<string, {
  title: string;
  description: string;
  stack: string[];
  order: number;
}> = {
  opera: {
    title: FEATURED_PROJECTS[0].title,
    description: FEATURED_PROJECTS[0].description,
    stack: FEATURED_PROJECTS[0].technologies,
    order: FEATURED_PROJECTS[0].order,
  },
  'vigia cidade': {
    title: FEATURED_PROJECTS[1].title,
    description: FEATURED_PROJECTS[1].description,
    stack: FEATURED_PROJECTS[1].technologies,
    order: FEATURED_PROJECTS[1].order,
  },
  nuvian: {
    title: FEATURED_PROJECTS[2].title,
    description: FEATURED_PROJECTS[2].description,
    stack: FEATURED_PROJECTS[2].technologies,
    order: FEATURED_PROJECTS[2].order,
  },
  'catalogo digital exclusive festas': {
    title: FEATURED_PROJECTS[3].title,
    description: FEATURED_PROJECTS[3].description,
    stack: FEATURED_PROJECTS[3].technologies,
    order: FEATURED_PROJECTS[3].order,
  },
  'mini crm': {
    title: 'Mini CRM',
    description: 'Gestão de leads full-stack com pipeline Kanban, dashboard de métricas, importação/exportação em Excel, autenticação e controle de acesso com RLS.',
    stack: ['React', 'TypeScript', 'Vite', 'Supabase (PostgreSQL, Auth, RLS)'],
    order: 1,
  },
  'guard gerenciador de contatos': {
    title: 'Guard — Gerenciador de contatos',
    description: 'Contatos pessoais com autenticação segura, upload de foto, busca e filtros, paginação, exportação em CSV e controle de acesso com RLS. A demo pública está pausada para conter custos de infraestrutura (backend/hospedagem); o código e o histórico no GitHub comprovam o produto criado.',
    stack: ['React', 'TypeScript', 'Vite', 'Supabase (PostgreSQL, Auth, Storage, RLS)'],
    order: 2,
  },
  'catalogo nick festas catalogo de produtos': {
    title: 'Catálogo Nick Festas',
    description: 'Catálogo de produtos e site institucional de loja e fábrica de artigos de festa em papel, com listagem dinâmica e layout responsivo, em uso real pelo negócio.',
    stack: ['React', 'TypeScript'],
    order: 3,
  },
  'sistema de agendamento para estudio de tatuagem': {
    title: 'Sistema de Agendamento para Estúdio de Tatuagem',
    description: 'Aplicação web desenvolvida para facilitar o agendamento de sessões de tatuagem, tanto para clientes quanto para tatuadores. A plataforma permite aos clientes escolherem horários disponíveis, visualizar portfólios dos tatuadores e enviar detalhes da tatuagem desejada. Para os administradores, oferece um painel com controle de agendamentos, notificações e gestão de usuários.',
    stack: ['TypeScript', 'React.js', 'Styled Components', 'React Hook Form', 'Framer Motion', 'Firebase Authentication', 'Firestore', 'Firebase Storage', 'Firebase Hosting', 'Vite'],
    order: 4,
  },
};

const HIDDEN_PROJECT_TITLES = [
  'calculadora',
  'portfolio antigo',
  'desafio psel front consumo da api do ibge',
];

const DEAD_PROJECT_URLS = new Set([
  'https://guard.up.railway.app',
]);

const isDeadProjectUrl = (url?: string) => {
  if (!url) return false;

  const normalizedUrl = url.trim().toLowerCase().replace(/\/+$/, '');
  return DEAD_PROJECT_URLS.has(normalizedUrl);
};

// Fallback exibido se o Firestore estiver indisponível (ex.: build sem as
// variáveis VITE_FIREBASE_*): a grade nunca fica vazia nem com link morto.
// Links conferidos em 2026-12-23; o site do Guard (Railway) retornava 404,
// por isso entra só o repositório. Opera, Nuvian e Exclusive Festas são
// mesclados a partir de src/data/featuredProjects.ts, com capas locais.
const FALLBACK_PROJECTS: Project[] = [
  {
    id: 'fallback-mini-crm',
    title: 'Mini CRM',
    description: PROJECT_PRESENTATION['mini crm'].description,
    image: '',
    type: 'web',
    technologies: PROJECT_PRESENTATION['mini crm'].stack,
    liveUrl: 'https://denioliver.github.io/Mini-CRM---Sistema-de-Gestao-de-Leads-/',
    githubUrl: 'https://github.com/denioliver/Mini-CRM---Sistema-de-Gestao-de-Leads-',
    order: 1,
  },
  {
    id: 'fallback-guard',
    title: 'Guard - gerenciador de contatos',
    description: PROJECT_PRESENTATION['guard gerenciador de contatos'].description,
    image: '',
    type: 'web',
    technologies: PROJECT_PRESENTATION['guard gerenciador de contatos'].stack,
    githubUrl: 'https://github.com/denioliver/Guard---Gerenciador-de-Contatos',
    order: 2,
  },
  {
    id: 'fallback-nick-festas',
    title: 'Catálogo Nick Festas – Catálogo de Produtos',
    description: PROJECT_PRESENTATION['catalogo nick festas catalogo de produtos'].description,
    image: '',
    type: 'web',
    technologies: PROJECT_PRESENTATION['catalogo nick festas catalogo de produtos'].stack,
    liveUrl: 'https://nickfestas.surge.sh/',
    order: 3,
  },
  {
    id: 'fallback-tatuagem',
    title: 'Sistema de Agendamento para Estúdio de Tatuagem',
    description: PROJECT_PRESENTATION['sistema de agendamento para estudio de tatuagem'].description,
    image: '',
    type: 'web',
    technologies: PROJECT_PRESENTATION['sistema de agendamento para estudio de tatuagem'].stack,
    liveUrl: 'https://denitattoodb.web.app/',
    order: 4,
  },
];

const normalizeTitle = (title: string) =>
  title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const getPresentation = (project: Project) => {
  const normalizedTitle = normalizeTitle(project.title);
  const presentation = PROJECT_PRESENTATION[normalizedTitle];

  return {
    title: presentation?.title ?? project.title,
    description: presentation?.description ?? project.description,
    stack: presentation?.stack ?? project.technologies,
    order: presentation?.order ?? project.order ?? Number.MAX_SAFE_INTEGER,
  };
};

export const ProjectsSimple = () => {
  const { t } = useTranslation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const projectsData = await getProjects();
      setProjects(
        mergeFeaturedProjects(
          projectsData.length > 0 ? projectsData : FALLBACK_PROJECTS,
        ) as Project[],
      );
    } catch (err) {
      console.error('Erro ao carregar projetos, usando fallback local:', err);
      setProjects(mergeFeaturedProjects(FALLBACK_PROJECTS) as Project[]);
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  const visibleProjects = projects
    .filter((project) => {
      const normalizedTitle = normalizeTitle(project.title);
      return project.visible !== false && !HIDDEN_PROJECT_TITLES.includes(normalizedTitle);
    })
    .sort((a, b) => {
      if (a.featured !== b.featured) {
        return a.featured ? -1 : 1;
      }

      const aPresentation = getPresentation(a);
      const bPresentation = getPresentation(b);
      return aPresentation.order - bPresentation.order;
    });

  // Se estiver carregando, mostrar loading
  if (loading) {
    return (
      <ProjectsContainer id="projects">
        <Container>
          <ScrollReveal>
            <Title>{t('projects.title')}</Title>
          </ScrollReveal>
          <SkeletonGrid aria-label={t('projects.loading')}>
            {[0, 1, 2, 3, 4, 5, 6].map((item) => (
              <SkeletonCard key={item} />
            ))}
          </SkeletonGrid>
        </Container>
      </ProjectsContainer>
    );
  }

  return (
    <ProjectsContainer id="projects">
      <Container>
        <ScrollReveal>
          <Title>{t('projects.title')}</Title>
        </ScrollReveal>

        <ScrollReveal stagger>
          <ProjectsGrid>
            {error ? (
              <ErrorMessage>
                {error}
                <br />
                <RetryButton type="button" onClick={() => void loadProjects()}>
                  Tentar novamente
                </RetryButton>
              </ErrorMessage>
            ) : visibleProjects.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: '#666', gridColumn: '1/-1' }}>
                {t('projects.empty')}
              </div>
            ) : (
              visibleProjects.map((project) => {
                const presentation = getPresentation(project);

                return (
                  <CardWrapper key={project.id}>
                    <ProjectCard3D
                      title={presentation.title}
                      description={presentation.description}
                      role={project.role}
                      icon="🚀"
                      stack={presentation.stack}
                      imageUrl={project.image || getProjectImage(project.title)}
                      liveUrl={isDeadProjectUrl(project.liveUrl) ? undefined : project.liveUrl}
                      githubUrl={isDeadProjectUrl(project.githubUrl) ? undefined : project.githubUrl}
                    />
                  </CardWrapper>
                );
              })
            )}
          </ProjectsGrid>
        </ScrollReveal>
      </Container>
    </ProjectsContainer>
  );
};
