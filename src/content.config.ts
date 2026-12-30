import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    /** optional ≤60-char SEO <title>; falls back to title */
    seoTitle: z.string().optional(),
    description: z.string(),
    summary: z.string().optional(),
    category: z.string(),
    pubDate: z.coerce.date(),
    dateModified: z.coerce.date().optional(),
    readTime: z.string(),
    author: z.string().default("Hangard Construction"),
    /** filename within src/assets/projects/ */
    heroImage: z.string(),
    heroImageAlt: z.string(),
    featured: z.boolean().default(false),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { blog };
