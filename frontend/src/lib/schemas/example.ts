import { z } from 'zod';

/**
 * Example form schema demonstrating Zod validation
 * Use this as a template for creating form schemas
 */
export const exampleFormSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().email('Invalid email address'),
  age: z.number().int().positive('Age must be a positive number').optional(),
});

export type ExampleFormData = z.infer<typeof exampleFormSchema>;
