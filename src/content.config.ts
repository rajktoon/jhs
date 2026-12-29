import { defineCollection, z } from 'astro:content';

const pagesCollection = defineCollection({
  label: 'Pages',
  type: 'content',
  schema: z.object({
    title: z.string(),
    slug: z.string(),
  }),
});

const blogCollection = defineCollection({
  label: 'Blog Posts',
  type: 'content',
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    date: z.date(),
    author: z.string().optional(),
    featuredImage: z.string().optional(),
  }),
});

export const collections = {
  pages: pagesCollection,
  blog: blogCollection,
};
