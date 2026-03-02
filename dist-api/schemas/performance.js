import { z } from 'zod';
export const addPerformanceSchema = z.object({
    body: z.object({
        studentId: z.string().uuid(),
        matchType: z.string().min(1),
        runs: z.number().or(z.string().transform((val) => parseInt(val, 10))).optional().nullable(),
        wickets: z.number().or(z.string().transform((val) => parseInt(val, 10))).optional().nullable(),
        fitnessScore: z.number().or(z.string().transform((val) => parseInt(val, 10))).optional().nullable(),
        remarks: z.string().optional().nullable(),
        date: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
    }),
});
export const getPerformanceSchema = z.object({
    query: z.object({
        studentId: z.string().uuid(),
    }),
});
