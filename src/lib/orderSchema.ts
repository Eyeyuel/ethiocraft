import { z } from 'zod';

export const demoInquirySchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  cityRegion: z.string().trim().min(2).max(80),
  note: z.string().trim().max(300).optional(),
});

export type DemoInquiryValues = z.infer<typeof demoInquirySchema>;

export interface DemoOrderConfirmation {
  readonly referenceId: string;
  readonly submittedAt: string;
  readonly itemCount: number;
  readonly subtotalUsd: number;
  readonly customerName: string;
}

export function createDemoOrderReference(): string {
  const num = String(Math.floor(1000 + Math.random() * 9000));
  return `DEMO-ORD-2026-${num}`;
}
