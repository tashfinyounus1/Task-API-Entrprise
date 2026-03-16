import { asyncHandler } from '../../../utils/asyncHandler.js';
import { createTask, listTasks, updateTask } from '../../../services/task.service.js';
import { logActivity } from '../../../services/activity.service.js';

export const create = asyncHandler(async (req, res) => {
  const task = await createTask(req.validated.body, req.user.id);
  await logActivity({ actorId: req.user.id, projectId: task.projectId, taskId: task.id, action: 'task.created' });
  res.status(201).json({ success: true, task });
});

export const list = asyncHandler(async (req, res) => {
  const result = await listTasks(req.query);
  res.status(200).json({ success: true, ...result });
});

export const update = asyncHandler(async (req, res) => {
  const task = await updateTask(req.validated.params.taskId, req.validated.body);
  await logActivity({ actorId: req.user.id, projectId: task.projectId, taskId: task.id, action: 'task.updated', meta: req.validated.body });
  res.status(200).json({ success: true, task });
});
