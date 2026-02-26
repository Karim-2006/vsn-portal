import { z } from 'zod';
export declare const createAnnouncementSchema: z.ZodObject<{
    body: z.ZodObject<{
        title: z.ZodString;
        content: z.ZodString;
        priority: z.ZodDefault<z.ZodEnum<{
            LOW: "LOW";
            MEDIUM: "MEDIUM";
            HIGH: "HIGH";
            URGENT: "URGENT";
        }>>;
        target_audience: z.ZodDefault<z.ZodEnum<{
            ALL: "ALL";
            STUDENTS: "STUDENTS";
            PARENTS: "PARENTS";
        }>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateAnnouncementSchema: z.ZodObject<{
    body: z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        content: z.ZodOptional<z.ZodString>;
        priority: z.ZodOptional<z.ZodEnum<{
            LOW: "LOW";
            MEDIUM: "MEDIUM";
            HIGH: "HIGH";
            URGENT: "URGENT";
        }>>;
        target_audience: z.ZodOptional<z.ZodEnum<{
            ALL: "ALL";
            STUDENTS: "STUDENTS";
            PARENTS: "PARENTS";
        }>>;
    }, z.core.$strip>;
}, z.core.$strip>;
