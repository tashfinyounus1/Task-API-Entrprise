import { asyncHandler } from '../../../utils/asyncHandler.js';
import { createProject, listProjects, addMember } from '../../../services/project.service.js';
import { logActivity } from '../../../services/activity.service.js';

export const create = asyncHandler(async (req, res) => {
  const project = await createProject(req.validated.body, req.user.id);
  await logActivity({ actorId: req.user.id, projectId: project.id, action: 'project.created' });
  res.status(201).json({ success: true, project });
});

export const list = asyncHandler(async (req, res) => {
  const result = await listProjects(req.query, req.user.id);
  res.status(200).json({ success: true, ...result });
});

export const addProjectMember = asyncHandler(async (req, res) => {
  const project = await addMember(
    req.validated.params.projectId,
    req.validated.body.userId,
    req.validated.body.role,
    req.user.id
  );
  await logActivity({
    actorId: req.user.id,
    projectId: req.validated.params.projectId,
    action: 'project.member_added',
    meta: req.validated.body
  });
  res.status(200).json({ success: true, project });
});
