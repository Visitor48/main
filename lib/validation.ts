import { z } from 'zod';

export const leadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10),
  honeypot: z.string().max(0).optional(),
  source: z.string().optional()
});
