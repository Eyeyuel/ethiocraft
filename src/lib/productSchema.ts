import { z } from 'zod';

export const productFormSchema = z.object({
  title: z.string().trim().min(3).max(100),
  titleAm: z.string().trim().max(120).optional(),
  category: z.string().trim().min(1),
  originRegion: z.string().trim().min(1),
  priceUsd: z.coerce.number().finite().positive().max(100000),
  stockQuantity: z.coerce.number().int().min(0).max(9999),
  materialsRaw: z.string().trim().max(240).optional(),
  description: z.string().trim().max(500).optional(),
  artisanStory: z.string().trim().max(1000).optional(),
  dimensions: z.string().trim().max(80).optional(),
  weight: z.string().trim().max(60).optional(),
  technique: z.string().trim().max(80).optional(),
  care: z.string().trim().max(120).optional(),
  image: z.string().min(1),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;

export const sellerProfileSchema = z.object({
  shopName: z.string().trim().min(2).max(100),
  shopNameAm: z.string().trim().max(120).optional(),
  region: z.string().trim().min(1),
  story: z.string().trim().max(1000),
  storyAm: z.string().trim().max(1200).optional(),
  bannerImage: z.string().min(1),
});

export type SellerProfileFormValues = z.infer<typeof sellerProfileSchema>;
