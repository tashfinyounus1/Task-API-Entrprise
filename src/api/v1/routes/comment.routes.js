import { Router } from 'express';
import { create, list } from '../controllers/comment.controller.js';
import { protect } from '../../../middleware/auth.middleware.js';
import { validate } from '../../../middleware/validate.middleware.js';
import { createCommentSchema } from '../schemas/comment.schema.js';

const router = Router();
router.use(protect);

router.get('/:taskId', list);
router.post('/:taskId', validate(createCommentSchema), create);

export default router;
