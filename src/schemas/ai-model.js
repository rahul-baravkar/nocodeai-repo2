import { z } from 'zod'

export const aiModelSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  provider: z.string().min(1, 'Provider is required'),
  modelName: z.string().min(1, 'Model name is required'),
  apiKey: z.string().min(10, 'API key is required'),
  baseUrl: z.string().url('Invalid base URL'),
  temperature: z.number().min(0).max(1),
  maxTokens: z.number().min(1).max(32000),
})
