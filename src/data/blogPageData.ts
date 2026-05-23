import { image } from '../lib/images';
import { blogPosts } from './site';

export const blogAuthors = [
  {
    slug: 'megan-woods',
    name: 'Megan Woods',
    role: 'Data Analyst, Diseco',
    avatar: image('webflow-author-megan.jpg'),
  },
  {
    slug: 'ryan-hill',
    name: 'Ryan Hill',
    role: 'Product Designer, PrismX',
    avatar: image('webflow-author-ryan.jpg'),
  },
  {
    slug: 'alex-stone',
    name: 'Alex Stone',
    role: 'Project Manager, Questo',
    avatar: image('webflow-author-alex.jpg'),
  },
];

// Assign authors round-robin so each post has an author slug for filtering
const postsWithAuthors = blogPosts.map((post, i) => ({
  ...post,
  badge: blogAuthors[i % blogAuthors.length].slug,
}));

export const blogArchivePageData = {
  hero: {
    eyebrow: 'Blog',
    title: 'The latest insights for you from us',
    description:
      'A flexible publishing layout for SaaS teams that use content to educate, convert, and support product adoption.'
  },

  blogSection: {
    intro: {
      eyebrow: 'Most popular articles',
      title: 'Most popular articles',
      description:
        'A flexible article layout with supporting archive cards for category and author detail pages.'
    },
    featured: postsWithAuthors[0],
    items: postsWithAuthors.slice(1),
    authors: blogAuthors,
  }
};
