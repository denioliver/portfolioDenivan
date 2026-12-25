import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { FEATURED_PROJECTS, mergeFeaturedProjects } from './featuredProjects.ts';

test('cadastra Opera, Nuvian e Exclusive Festas em destaque, nesta ordem', () => {
  assert.deepEqual(
    FEATURED_PROJECTS.map((project) => project.title),
    ['Opera', 'Vigia Cidade', 'Nuvian', 'Catálogo Digital — Exclusive Festas'],
  );
  assert.deepEqual(FEATURED_PROJECTS.map((project) => project.order), [1, 2, 3, 4]);
  assert.ok(FEATURED_PROJECTS.every((project) => project.featured && project.visible));
});

test('usa imagens locais do projeto, sem depender de upload', () => {
  for (const project of FEATURED_PROJECTS) {
    assert.match(project.image, /^\/projects\/[a-z-]+\.svg(?:\?v=[a-z0-9-]+)?$/);
    const localPath = new URL(`../../public${project.image.split('?')[0]}`, import.meta.url);
    assert.ok(existsSync(localPath), `${project.image} deve existir em public/`);
    assert.match(readFileSync(localPath, 'utf8'), /<svg[\s>]/);
  }
});

test('Opera, Nuvian e Exclusive Festas usam imagem real do produto, não capa genérica', () => {
  for (const title of ['Opera', 'Vigia Cidade', 'Nuvian', 'Catálogo Digital — Exclusive Festas']) {
    const project = FEATURED_PROJECTS.find((item) => item.title === title);
    const localPath = new URL(`../../public${project.image.split('?')[0]}`, import.meta.url);
    const svg = readFileSync(localPath, 'utf8');
    assert.match(svg, /data:image\/(?:jpeg|png);base64,/, `${title} deve embutir a imagem real`);
    assert.match(svg, /imagem real/i, `${title} deve registrar a origem da imagem`);
  }
});

test('Guard explica a demo pausada por custo e aponta o GitHub como prova', () => {
  const projectsSimple = readFileSync(
    new URL('../components/ProjectsSimple.tsx', import.meta.url),
    'utf8',
  );
  assert.match(projectsSimple, /demo pública está pausada para conter custos de infraestrutura/i);
  assert.match(projectsSimple, /código e o histórico no GitHub comprovam/i);
});

test('não expõe número de clientes, valores nem links não confirmados', () => {
  const serialized = JSON.stringify(FEATURED_PROJECTS);
  assert.match(serialized, /clientes pagantes/i);
  assert.doesNotMatch(serialized, /dois clientes|2 clientes|R\$|joubertech\.com/i);
  assert.equal(FEATURED_PROJECTS[0].liveUrl, 'https://operanet.site/');
  assert.ok(FEATURED_PROJECTS.slice(1).every((project) => !project.liveUrl && !project.githubUrl));
});

test('mescla com o Firestore sem duplicar projeto já cadastrado no admin', () => {
  const remote = [
    { id: 'admin-opera', title: 'Ópera', description: 'duplicado', image: '', type: 'web', technologies: [] },
    { id: 'mini', title: 'Mini CRM', description: 'existente', image: '', type: 'web', technologies: [] },
  ];
  const merged = mergeFeaturedProjects(remote);
  assert.deepEqual(merged.map((project) => project.title), [
    'Opera',
    'Vigia Cidade',
    'Nuvian',
    'Catálogo Digital — Exclusive Festas',
    'Mini CRM',
  ]);
});
