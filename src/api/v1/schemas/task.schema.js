import { z } from 'zod';
export const createTaskSchema = z.object({
  body: z.object({
    projectId: z.string().min(1),
    title: z.string().min(2).max(160),
    description: z.string().max(1000).optional(),
    assigneeId: z.string().optional(),
    priority: z.enum(['LOW','MEDIUM','HIGH']).optional(),
    dueDate: z.string().datetime().optional()
  }),
  params: z.object({}),
  query: z.object({})
});
export const updateTaskSchema = z.object({
  body: z.object({
    title: z.string().min(2).max(160).optional(),
    description: z.string().max(1000).optional(),
    status: z.enum(['TODO','IN_PROGRESS','DONE']).optional(),
    priority: z.enum(['LOW','MEDIUM','HIGH']).optional(),
    assigneeId: z.string().nullable().optional(),
    dueDate: z.string().datetime().nullable().optional()
  }),
  params: z.object({ taskId: z.string().min(1) }),
  query: z.object({})
});
