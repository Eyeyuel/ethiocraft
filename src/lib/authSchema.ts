import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    role: z.enum(['seller', 'buyer']),
    fullName: z.string().trim().min(2).max(80),
    email: z.string().trim().email().max(120),
    password: z.string().min(6).max(64),
    confirmPassword: z.string().min(1),
    shopName: z.string().trim().max(80).optional(),
    region: z.string().trim().max(64).optional(),
    story: z.string().trim().max(300).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: 'custom',
        path: ['confirmPassword'],
        message: 'password_mismatch',
      });
    }
    if (data.role === 'seller' && (!data.shopName || data.shopName.trim().length < 2)) {
      ctx.addIssue({
        code: 'custom',
        path: ['shopName'],
        message: 'shop_name_required',
      });
    }
  });

export type SignupFormValues = z.infer<typeof signupSchema>;

/** Accepts only same-origin relative paths to avoid open redirects. */
export function sanitizeNextPath(raw: string | null, fallback: string): string {
  if (!raw) return fallback;
  if (!raw.startsWith('/') || raw.startsWith('//')) return fallback;
  return raw;
}
