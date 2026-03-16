import { Router } from 'express';
import { addProjectMember, create, list } from '../controllers/project.controller.js';
import { protect } from '../../../middleware/auth.middleware.js';
import { validate } from '../../../middleware/validate.middleware.js';
import { addMemberSchema, createProjectSchema } from '../schemas/project.schema.js';

const router = Router();
router.use(protect);

router.get('/', list);
router.post('/', validate(createProjectSchema), create);
router.patch('/:projectId/members', validate(addMemberSchema), addProjectMember);

export default router;
