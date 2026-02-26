import { z } from 'zod';
export declare const addPerformanceSchema: z.ZodObject<{
    body: z.ZodObject<{
        studentId: z.ZodString;
        matchType: z.ZodString;
        runs: z.ZodNullable<z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>]>>>;
        wickets: z.ZodNullable<z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>]>>>;
        fitnessScore: z.ZodNullable<z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>]>>>;
        remarks: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        date: z.ZodUnion<[z.ZodString, z.ZodString]>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const getPerformanceSchema: z.ZodObject<{
    query: z.ZodObject<{
        studentId: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
