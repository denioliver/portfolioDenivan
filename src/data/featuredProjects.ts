export interface FeaturedProject {
  id: string;
  title: string;
  description: string;
  role: string;
  image: string;
  type: 'web' | 'mobile';
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  order: number;
  featured: boolean;
  visible: boolean;
}

// Projetos principais mantidos no código, com capas locais em public/projects.
// Assim eles aparecem no topo mesmo sem upload no Firebase Storage e mesmo se
// o Firestore estiver indisponível. Links só entram aqui quando confirmados.
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'local-opera',
    title: 'Opera',
    description:
      'ERP/SaaS modular e white-label para gestão empresarial, em produção para clientes pagantes. Reúne CRM, estoque, pedidos, financeiro, fiscal, PDV, agenda, permissões e relatórios em web, mobile e PWA, com módulos ativados conforme o segmento de cada empresa.',
    role: 'Concepção, arquitetura e direcionamento técnico',
    image: '/projects/opera.svg?v=real-1',
    liveUrl: 'https://operanet.site/',
    type: 'web',
    technologies: [
      'React',
      'React Native',
      'TypeScript',
      'Expo',
      'Node.js',
      'Firebase',
      'Vite',
    ],
    order: 1,
    featured: true,
    visible: true,
  },
  {
    id: 'local-vigia-cidade',
    title: 'Vigia Cidade',
    description:
      'Plataforma de monitoramento urbano com IA: câmeras conectadas a uma central, busca nas gravações descrevendo o que procura em linguagem natural, grade ao vivo, cofre de evidências criptografado e prova anti-adulteração dos trechos com Web3/Solidity. Busca por descrição com confirmação humana, sem reconhecimento facial.',
    role: 'Concepção do produto e desenvolvimento',
    image: '/projects/vigia-cidade.svg?v=real-1',
    type: 'web',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Firebase',
      'WebRTC',
      'IA no navegador',
      'Solidity',
      'Web3',
    ],
    order: 2,
    featured: true,
    visible: true,
  },
  {
    id: 'local-nuvian',
    title: 'Nuvian',
    description:
      'E-commerce de moda desenvolvido do zero, com jornada completa de compra, pagamentos integrados, pontos, cashback, cupons, avaliações e área de lojistas com aprovação de contas.',
    role: 'Maior parte do desenvolvimento',
    image: '/projects/nuvian.svg?v=real-3',
    type: 'mobile',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Pagar.me'],
    order: 3,
    featured: true,
    visible: true,
  },
  {
    id: 'local-exclusive-festas',
    title: 'Catálogo Digital — Exclusive Festas',
    description:
      'Catálogo B2B de artigos de festa para lojistas, com produtos e variações de cor, busca, lista de pedidos e painel administrativo para manter o catálogo atualizado.',
    role: 'Desenvolvimento do catálogo e da experiência de pedidos',
    image: '/projects/exclusive-festas.svg?v=real-2',
    type: 'web',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Firebase',
      'Firestore',
      'Tailwind CSS',
    ],
    order: 4,
    featured: true,
    visible: true,
  },
];

const normalizeTitle = (title: string) =>
  title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const FEATURED_ALIASES = new Set([
  'opera',
  'nuvian',
  'nuvia',
  'catalogo digital exclusive festas',
  'catalogo exclusive festas',
  'exclusive festas',
  'vigia cidade',
]);

export const mergeFeaturedProjects = <T extends { title: string }>(
  projects: T[],
): Array<FeaturedProject | T> => [
  ...FEATURED_PROJECTS,
  ...projects.filter(
    (project) => !FEATURED_ALIASES.has(normalizeTitle(project.title)),
  ),
];
