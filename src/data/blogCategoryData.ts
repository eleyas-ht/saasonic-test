import { blogPosts } from './site';

export const blogCategoryPageData = {
  hero: {
    eyebrow: 'Category',
    title: 'Growth insights',
    description: 'A category archive template for organizing content by theme, funnel stage, or audience.'
  },

  blogSection: {
    intro: {
      eyebrow: 'Category posts',
      title: 'Articles in this category',
      description: 'Reuse the card archive pattern for categories, tags, resources, or newsroom pages.'
    },
    items: blogPosts
  }
};
