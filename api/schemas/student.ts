import { z } from 'zod';

export const updateStudentSchema = z.object({
  body: z.object({
    first_name: z.string().min(1).optional(),
    last_name: z.string().min(1).optional(),
    guardian_name: z.string().min(1).optional(),
    guardian_phone: z.string().min(10).optional(),
    player_role: z.string().optional(),
    medical_info: z.string().optional().nullable(),
    is_active: z.boolean().optional(),
  }),
});
