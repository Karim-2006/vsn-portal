import { z } from 'zod';
export const createAnnouncementSchema = z.object({
    body: z.object({
        title: z.string().min(1, 'Title is required'),
        content: z.string().min(1, 'Content is required'),
        priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
        target_audience: z.enum(['ALL', 'STUDENTS', 'PARENTS']).default('ALL'),
    }),
});
export const updateAnnouncementSchema = z.object({
    body: z.object({
        title: z.string().min(1).optional(),
        content: z.string().min(1).optional(),
        priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
        target_audience: z.enum(['ALL', 'STUDENTS', 'PARENTS']).optional(),
    }),
});
