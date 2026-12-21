import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "src/content/projects",
  }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    role: z.string(),
    stack: z.array(z.string()),
    featured: z.boolean().default(false),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    highlights: z.array(z.string()),
    order: z.number(),
  }),
});

export const collections = { projects };
