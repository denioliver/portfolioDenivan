import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { FEATURED_PROJECTS, mergeFeaturedProjects } from './featuredProjects.ts';

test('cadastra Opera, Nuvian e Exclusive Festas em destaque, nesta ordem', () => {
  assert.deepEqual(
    FEATURED_PROJECTS.map((project) => project.title),
    ['Opera', 'Nuvian', 'Catálogo Digital — Exclusive Festas'],
  );
  assert.deepEqual(FEATURED_PROJECTS.map((project) => project.order), [1, 2, 3]);
  assert.ok(FEATURED_PROJECTS.every((project) => project.featured && project.visible));
});

test('usa imagens locais do projeto, sem depender de upload', () => {
  for (const project of FEATURED_PROJECTS) {
    assert.match(project.image, /^\/projects\/[a-z-]+\.svg$/);
    const localPath = new URL(`../../public${project.image}`, import.meta.url);
    assert.ok(existsSync(localPath), `${project.image} deve existir em public/`);
    assert.match(readFileSync(localPath, 'utf8'), /<svg[\s>]/);
  }
});

test('não expõe número de clientes, valores nem links não confirmados', () => {
  const serialized = JSON.stringify(FEATURED_PROJECTS);
  assert.match(serialized, /clientes pagantes/i);
  assert.doesNotMatch(serialized, /dois clientes|2 clientes|R\$|joubertech\.com|operanet\.site/i);
  assert.ok(FEATURED_PROJECTS.every((project) => !project.liveUrl && !project.githubUrl));
});

test('mescla com o Firestore sem duplicar projeto já cadastrado no admin', () => {
  const remote = [
    { id: 'admin-opera', title: 'Ópera', description: 'duplicado', image: '', type: 'web', technologies: [] },
    { id: 'mini', title: 'Mini CRM', description: 'existente', image: '', type: 'web', technologies: [] },
  ];
  const merged = mergeFeaturedProjects(remote);
  assert.deepEqual(merged.map((project) => project.title), [
    'Opera',
    'Nuvian',
    'Catálogo Digital — Exclusive Festas',
    'Mini CRM',
  ]);
});
