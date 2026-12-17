import { Router } from 'express';
import { protect, authorize } from '../../middlewares/auth.middleware.js';
import validateBody from '../../middlewares/validateRequest.js';
import { create, getAll, getById, update, remove } from './feedback.controller.js';

const feedbackRules = {
  order: { required: true, type: 'string', isMongoId: true },
  rating: { required: true, type: 'number', min: 1, max: 5 },
  comment: { type: 'string', maxLength: 500 },
  customerName: { type: 'string', maxLength: 100 },
};

const feedbackUpdateRules = {
  rating: { type: 'number', min: 1, max: 5 },
  comment: { type: 'string', maxLength: 500 },
  customerName: { type: 'string', maxLength: 100 },
};

const router = Router();

router.post('/', validateBody(feedbackRules), create);
router.get('/', protect, getAll);
router.get('/:id', protect, getById);
router.put('/:id', protect, authorize('owner', 'manager'), validateBody(feedbackUpdateRules), update);
router.delete('/:id', protect, authorize('owner', 'manager'), remove);

export default router;
