import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(), // Format: "YYYY/MM/DD"
    imageUrl: z.string().url(),
  }),
});

const talks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/talks' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    videoUrl: z.string().url(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      description: z.string(),
      githubUrl: z.string().url(),
      liveUrl: z.string().url().optional(),
      docsUrl: z.string().url().optional(),
      postUrl: z.string().optional(),
      image: image(),
      imageAlt: z.string(),
      hero: image().optional(),
      heroAlt: z.string().optional(),
      caseStudy: z.boolean().default(false),
      status: z.string().optional(),
      role: z.string().optional(),
      timeline: z.string().optional(),
      tools: z.array(z.string()).optional(),
      order: z.number().optional(),
    }),
});

export const collections = { blog, talks, projects };
