import { prisma } from '../infrastructure/database/prisma.js';
export async function logActivity({ actorId, projectId = null, taskId = null, action, meta = null }) {
  return prisma.activity.create({ data: { actorId, projectId, taskId, action, meta } });
}
