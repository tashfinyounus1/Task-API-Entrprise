import { Router } from 'express';
import { create, list, update } from '../controllers/task.controller.js';
import { protect } from '../../../middleware/auth.middleware.js';
import { validate } from '../../../middleware/validate.middleware.js';
import { createTaskSchema, updateTaskSchema } from '../schemas/task.schema.js';

const router = Router();
router.use(protect);

router.get('/', list);
router.post('/', validate(createTaskSchema), create);
router.patch('/:taskId', validate(updateTaskSchema), update);

export default router;
