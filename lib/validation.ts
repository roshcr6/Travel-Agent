import { z } from 'zod';

export const TravelInputSchema = z.object({
  input: z
    .string()
    .min(10, 'Please provide more details about your trip')
    .max(5000, 'Input is too long. Please keep it under 5000 characters'),
  focusMode: z.boolean().optional().default(false),
});

export const TaskSchema = z.object({
  id: z.string(),
  original: z.string(),
  cleaned: z.string(),
  phase: z.string(),
  priority: z.enum(['High', 'Medium', 'Low']),
  timeHint: z.string().optional(),
  inferred: z.boolean(),
  completed: z.boolean().optional(),
});

export const DestinationContextSchema = z.object({
  destination: z.string(),
  tripType: z.enum(['Domestic', 'International', 'Unknown']),
  confidence: z.enum(['High', 'Medium', 'Low']),
});

export const TravelPlanSchema = z.object({
  destinationContext: DestinationContextSchema,
  phases: z.object({
    beforeDeparture: z.array(TaskSchema),
    transit: z.array(TaskSchema),
    duringStay: z.array(TaskSchema),
    optional: z.array(TaskSchema),
  }),
  visualState: z.enum(['PRE_DEPARTURE', 'TRANSIT', 'IN_STAY', 'FLEXIBLE']),
  focusTasks: z.array(TaskSchema).optional(),
  contextualNotes: z.array(z.string()).optional(),
});

export type ValidationResult<T> = 
  | { success: true; data: T }
  | { success: false; error: string };

export function validateInput<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): ValidationResult<T> {
  try {
    const validated = schema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const messages = error.errors.map((e) => e.message).join(', ');
      return { success: false, error: messages };
    }
    return { success: false, error: 'Validation failed' };
  }
}
