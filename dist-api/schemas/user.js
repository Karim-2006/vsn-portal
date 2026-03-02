import { z } from 'zod';
export const resetPasswordSchema = z.object({
    params: z.object({
        id: z.string().uuid({ message: 'Invalid User ID' }),
    }),
});
