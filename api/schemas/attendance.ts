import { z } from 'zod';

export const markAttendanceSchema = z.object({
  body: z.object({
    studentId: z.string().uuid(),
    date: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
    status: z.enum(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']),
  }),
});

export const getAttendanceSchema = z.object({
  query: z.object({
    studentId: z.string().uuid().optional(),
    dateFrom: z.string().optional(),
    dateTo: z.string().optional(),
  }),
});
