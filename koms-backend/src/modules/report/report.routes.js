import { Router } from 'express';
import { authorize, protect } from '../../middlewares/auth.middleware.js';
import { ROLES } from '../../constants/roles.js';
import { getTodayReport, getDateRangeReport, getTableOccupancySummary } from './report.controller.js';

const router = Router();

const managerUp = [ROLES.OWNER, ROLES.MANAGER];

router.get('/today', protect, authorize(...managerUp), getTodayReport);
router.get('/range', protect, authorize(...managerUp), getDateRangeReport);
router.get('/table-occupancy', protect, authorize(...managerUp), getTableOccupancySummary);

export default router;
