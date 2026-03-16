import { prisma } from '../infrastructure/database/prisma.js';
import { env } from '../config/env.js';
import { getCache, setCache, delByPrefix } from '../infrastructure/cache/cache.js';
import { projectRepository } from '../infrastructure/repositories/index.js';
import { ApiError } from '../utils/ApiError.js';
import { getPagination } from '../utils/pagination.js';

export async function createProject(data, userId) {
  const project = await projectRepository.create({
    name: data.name,
    description: data.description,
    ownerId: userId,
    members: { create: [{ userId, role: 'PROJECT_OWNER' }] }
  });
  await delByPrefix(`projects:${userId}:`);
  return project;
}

export async function listProjects(query, userId) {
  const { page, limit, skip } = getPagination(query);
  const cacheKey = `projects:${userId}:${page}:${limit}`;
  const cached = await getCache(cacheKey);
  if (cached) return { ...cached, cached: true };

  const [items, total] = await Promise.all([
    projectRepository.listByMember(userId, skip, limit),
    projectRepository.countByMember(userId)
  ]);

  const payload = { items, meta: { page, limit, total } };
  await setCache(cacheKey, payload, env.cacheTtlSeconds);
  return payload;
}

export async function addMember(projectId, userId, role, actorId) {
  const project = await projectRepository.findById(projectId);
  if (!project || project.deletedAt) throw new ApiError(404, 'Project not found');
  if (project.ownerId !== actorId) throw new ApiError(403, 'Only project owner can add members');

  await prisma.projectMember.upsert({
    where: { projectId_userId: { projectId, userId } },
    update: { role: role || 'MEMBER' },
    create: { projectId, userId, role: role || 'MEMBER' }
  });

  await delByPrefix('projects:');
  return prisma.project.findUnique({ where: { id: projectId }, include: { members: true } });
}
