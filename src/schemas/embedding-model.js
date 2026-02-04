import { z } from 'zod'

export const embeddingModelSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  provider: z.string().min(1, 'Provider is required'),
  modelName: z.string().min(1, 'Model name is required'),
  apiKey: z.string().min(10, 'API key is required'),
  baseUrl: z.string().min(1, 'Base URL is required'),
  // ✅ embedding-specific fields
  dimensions: z.number().min(1, 'Dimensions is required'),
 
})
