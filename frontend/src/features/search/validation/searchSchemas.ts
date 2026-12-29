import { z } from 'zod';

export const searchQuerySchema = z
  .string()
  .trim()
  .normalize('NFKC')
  .min(1, 'Enter a search query')
  .max(120, 'Search queries may contain at most 120 characters');

export const incomingSearchParamsSchema = z.object({
  q: z.string().trim().max(120).optional(),
  category: z.string().max(100).optional(),
  subcategory: z.string().max(100).optional(),
  county: z.string().max(100).optional(),
  town: z.string().max(100).optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  rating: z.coerce.number().int().min(1).max(4).optional(),
  sort: z.enum(['relevance', 'price-low', 'price-high', 'newest']).optional(),
  page: z.coerce.number().int().positive().optional(),
});
