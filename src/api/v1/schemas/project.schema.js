import { z } from 'zod';
export const createProjectSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(120),
    description: z.string().max(1000).optional()
  }),
  params: z.object({}),
  query: z.object({})
});
export const addMemberSchema = z.object({
  body: z.object({ userId: z.string().min(1), role: z.enum(['PROJECT_MANAGER','MEMBER','VIEWER']).optional() }),
  params: z.object({ projectId: z.string().min(1) }),
  query: z.object({})
});
