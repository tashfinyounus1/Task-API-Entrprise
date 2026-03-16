import { asyncHandler } from '../../../utils/asyncHandler.js';
import { prisma } from '../../../infrastructure/database/prisma.js';
import { logActivity } from '../../../services/activity.service.js';

export const create = asyncHandler(async (req, res) => {
  const comment = await prisma.comment.create({
    data: {
      taskId: req.validated.params.taskId,
      authorId: req.user.id,
      body: req.validated.body.body
    }
  });
  await logActivity({ actorId: req.user.id, taskId: req.validated.params.taskId, action: 'comment.created' });
  res.status(201).json({ success: true, comment });
});

export const list = asyncHandler(async (req, res) => {
  const comments = await prisma.comment.findMany({
    where: { taskId: req.params.taskId, deletedAt: null },
    include: { author: { select: { id: true, name: true, email: true } } },
    orderBy: { createdAt: 'desc' }
  });
  res.status(200).json({ success: true, comments });
});
