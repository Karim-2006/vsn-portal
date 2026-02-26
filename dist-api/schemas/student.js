import { z } from 'zod';
export const createStudentSchema = z.object({
    body: z.object({
        first_name: z.string().min(1, "First name is required"),
        last_name: z.string().min(1, "Last name is required"),
        email: z.string().email("Invalid email"),
        date_of_birth: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)")),
        guardian_name: z.string().min(1, "Guardian name is required"),
        guardian_phone: z.string().min(10, "Phone number must be at least 10 digits"),
        player_role: z.string().optional(),
        batting_style: z.string().optional(),
        bowling_style: z.string().optional(),
        medical_info: z.string().optional().nullable(),
    }),
});
export const updateStudentSchema = z.object({
    body: z.object({
        first_name: z.string().min(1).optional(),
        last_name: z.string().min(1).optional(),
        email: z.string().email().optional(),
        date_of_birth: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)")).optional(),
        guardian_name: z.string().min(1).optional(),
        guardian_phone: z.string().min(10).optional(),
        player_role: z.string().optional(),
        batting_style: z.string().optional(),
        bowling_style: z.string().optional(),
        medical_info: z.string().optional().nullable(),
        is_active: z.boolean().optional(),
    }),
});
