import { Router } from 'express';
import { protect, authorize } from '../../middlewares/auth.middleware.js';
import { create, getAll, getById, update, remove } from './feedback.controller.js';

const router = Router();

router.post('/', create);
router.get('/', protect, getAll);
router.get('/:id', protect, getById);
router.put('/:id', protect, authorize('owner', 'manager'), update);
router.delete('/:id', protect, authorize('owner', 'manager'), remove);

export default router;
