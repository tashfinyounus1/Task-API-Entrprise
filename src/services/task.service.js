import { prisma } from '../infrastructure/database/prisma.js';
import { env } from '../config/env.js';
import { getCache, setCache, delByPrefix } from '../infrastructure/cache/cache.js';
import { ApiError } from '../utils/ApiError.js';
import { getPagination } from '../utils/pagination.js';
import { eventBus } from '../core/events/eventBus.js';

export async function createTask(data, actorId) {
  const member = await prisma.projectMember.findFirst({ where: { projectId: data.projectId, userId: actorId } });
  if (!member) throw new ApiError(403, 'Not a project member');

  const task = await prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      projectId: data.projectId,
      assigneeId: data.assigneeId,
      createdById: actorId,
      priority: data.priority || 'MEDIUM',
      dueDate: data.dueDate ? new Date(data.dueDate) : null
    },
    include: { assignee: true }
  });

  eventBus.emit('task.created', {
    assigneeEmail: task.assignee?.email,
    title: task.title
  });

  await delByPrefix('tasks:');
  return task;
}

export async function listTasks(query) {
  const { page, limit, skip } = getPagination(query);
  const cacheKey = `tasks:${JSON.stringify(query)}:${page}:${limit}`;
  const cached = await getCache(cacheKey);
  if (cached) return { ...cached, cached: true };

  const where = { deletedAt: null };
  if (query.projectId) where.projectId = query.projectId;
  if (query.status) where.status = query.status;
  if (query.priority) where.priority = query.priority;
  if (query.assigneeId) where.assigneeId = query.assigneeId;

  const [items, total] = await Promise.all([
    prisma.task.findMany({
      where,
      include: {
        assignee: { select: { id: true, name: true, email: true } },
        project: { select: { id: true, name: true } }
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit
    }),
    prisma.task.count({ where })
  ]);

  const payload = { items, meta: { page, limit, total } };
  await setCache(cacheKey, payload, env.cacheTtlSeconds);
  return payload;
}

export async function updateTask(taskId, updates) {
  const data = { ...updates };
  if (data.dueDate) data.dueDate = new Date(data.dueDate);
  const task = await prisma.task.update({ where: { id: taskId }, data });
  await delByPrefix('tasks:');
  return task;
}
