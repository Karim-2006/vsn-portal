import { z } from 'zod';
export const markAttendanceSchema = z.object({
    body: z.object({
        studentId: z.string().uuid(),
        date: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
        status: z.enum(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']),
        sessionType: z.string().optional(),
        remarks: z.string().optional(),
        checkInTime: z.string().optional(),
        checkOutTime: z.string().optional(),
    }),
});
export const getAttendanceSchema = z.object({
    query: z.object({
        studentId: z.string().uuid().optional(),
        dateFrom: z.string().optional(),
        dateTo: z.string().optional(),
        sessionType: z.string().optional(),
    }),
});
