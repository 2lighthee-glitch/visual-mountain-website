export type Project = {
  _id: string;
  title: string;
  category: 'brand' | 'art' | 'motion';
  subtitle?: string;
  label?: string;
  description?: string;
  closingNote?: string;
  information?: { type?: string; creativeDirection?: string; concept?: string; visualStyle?: string; technique?: string; theme?: string; format?: string };
  theme?: string;
  coverUrl?: string;
  coverAlt?: string;
  videoUrl?: string;
  gallery?: { _key: string; url?: string; alt?: string }[];
};
