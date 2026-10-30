import { draftMode } from 'next/headers';
import { VisualEditing } from 'next-sanity/visual-editing';
import Portfolio from '@/components/Portfolio';
import { demoProjects } from '@/lib/demo';
import { isConfigured } from '@/sanity/env';
import { sanityFetch, SanityLive } from '@/sanity/live';
import { projectsQuery } from '@/sanity/queries';
import type { Project } from '@/lib/types';

export default async function Home() {
  const preview = (await draftMode()).isEnabled;
  // Only the unconfigured demo uses sample data. CMS failures reach the error boundary.
  const projects: Project[] = isConfigured
    ? (await sanityFetch({ query: projectsQuery })).data as Project[]
    : demoProjects;
  return <>
    {preview && <aside className="preview-banner">초안 미리보기 <a href="/api/draft-mode/disable">미리보기 종료 ↗</a></aside>}
    <Portfolio projects={projects} />
    {isConfigured && <SanityLive />}
    {preview && <VisualEditing />}
  </>;
}
