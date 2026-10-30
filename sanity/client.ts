import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId } from './env';

// A placeholder allows the demo and /studio setup screen to build without credentials.
export const client = createClient({
  projectId: projectId || 'unconfigured', dataset, apiVersion, useCdn: true,
  stega: { studioUrl: '/studio' },
});
