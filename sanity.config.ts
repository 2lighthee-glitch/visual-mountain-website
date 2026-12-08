'use client';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { presentationTool } from 'sanity/presentation';
import { project } from './sanity/schema';
import { dataset, projectId } from './sanity/env';

export default defineConfig({
  name: 'visual-mountain', title: 'VISUAL MOUNTAIN · 콘텐츠 관리',
  projectId: projectId || 'unconfigured', dataset, basePath: '/studio',
  plugins: [structureTool(), presentationTool({
    previewUrl: { origin: typeof window === 'undefined' ? 'http://localhost:3000' : window.location.origin, previewMode: { enable: '/api/draft-mode/enable', disable: '/api/draft-mode/disable' } },
    resolve: { locations: { project: { locations: [{ title: '주요 프로젝트', href: '/#work' }] } } },
  })],
  schema: { types: [project] },
});
