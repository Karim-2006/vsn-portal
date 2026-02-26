import { z } from 'zod';
export declare const createStudentSchema: z.ZodObject<{
    body: z.ZodObject<{
        first_name: z.ZodString;
        last_name: z.ZodString;
        email: z.ZodString;
        date_of_birth: z.ZodUnion<[z.ZodString, z.ZodString]>;
        guardian_name: z.ZodString;
        guardian_phone: z.ZodString;
        player_role: z.ZodOptional<z.ZodString>;
        batting_style: z.ZodOptional<z.ZodString>;
        bowling_style: z.ZodOptional<z.ZodString>;
        medical_info: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateStudentSchema: z.ZodObject<{
    body: z.ZodObject<{
        first_name: z.ZodOptional<z.ZodString>;
        last_name: z.ZodOptional<z.ZodString>;
        email: z.ZodOptional<z.ZodString>;
        date_of_birth: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodString]>>;
        guardian_name: z.ZodOptional<z.ZodString>;
        guardian_phone: z.ZodOptional<z.ZodString>;
        player_role: z.ZodOptional<z.ZodString>;
        batting_style: z.ZodOptional<z.ZodString>;
        bowling_style: z.ZodOptional<z.ZodString>;
        medical_info: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        is_active: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>;
