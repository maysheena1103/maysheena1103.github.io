import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { categoryIds } from "./data/categories";

const stories = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/stories" }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		categories: z.array(z.enum(categoryIds)).min(1),
		tools: z.string(),
		order: z.number(),
	}),
});

export const collections = { stories };
