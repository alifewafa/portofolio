import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    category: z.string(),
    year: z.string(),
    concept: z.string(),
    link: z.string().url()
      .refine(value => ['http:', 'https:'].includes(new URL(value).protocol))
      .nullable()
      .optional(),
    videoUrl: z.string().url()
      .refine(value => ['http:', 'https:'].includes(new URL(value).protocol))
      .nullable()
      .optional(),
    videoFile: z.string().nullable().optional(),
    previewImage: z.string(),
    gallery: z.array(z.string()).optional(),
    galleryVideos: z.array(z.string()).optional(),
  }),
});

const settings = defineCollection({
  type: 'data',
  schema: z.record(z.unknown()),
});

export const collections = { projects, settings };