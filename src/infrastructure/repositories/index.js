import { prisma } from '../database/prisma.js';
import { UserRepository } from '../../domain/repositories/user.repository.js';
import { ProjectRepository } from '../../domain/repositories/project.repository.js';

export const userRepository = new UserRepository(prisma);
export const projectRepository = new ProjectRepository(prisma);
