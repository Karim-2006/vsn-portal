import { z } from 'zod';
export declare const markAttendanceSchema: z.ZodObject<{
    body: z.ZodObject<{
        studentId: z.ZodString;
        date: z.ZodUnion<[z.ZodString, z.ZodString]>;
        status: z.ZodEnum<{
            PRESENT: "PRESENT";
            ABSENT: "ABSENT";
            LATE: "LATE";
            EXCUSED: "EXCUSED";
        }>;
        sessionType: z.ZodOptional<z.ZodString>;
        remarks: z.ZodOptional<z.ZodString>;
        checkInTime: z.ZodOptional<z.ZodString>;
        checkOutTime: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const getAttendanceSchema: z.ZodObject<{
    query: z.ZodObject<{
        studentId: z.ZodOptional<z.ZodString>;
        dateFrom: z.ZodOptional<z.ZodString>;
        dateTo: z.ZodOptional<z.ZodString>;
        sessionType: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
