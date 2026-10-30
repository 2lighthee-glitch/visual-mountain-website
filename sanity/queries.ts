import { defineQuery } from 'next-sanity';

export const projectsQuery = defineQuery(`*[_type == "project"] | order(order asc, _createdAt desc) {
  _id, title, category, subtitle, label, description, closingNote, information, theme,
  "coverUrl": cover.asset->url, "coverAlt": cover.alt,
  "videoUrl": select(videoSource == "upload" => video.asset->url, videoSource == "url" => videoUrl),
  "gallery": gallery[]{_key, alt, "url": asset->url}
}`);
