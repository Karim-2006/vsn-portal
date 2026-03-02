import { z } from 'zod';
export const paginationSchema = z.object({
    query: z.object({
        page: z.string().transform((val) => parseInt(val, 10)).optional(),
        limit: z.string().transform((val) => parseInt(val, 10)).optional(),
        search: z.string().optional(),
    }),
});
