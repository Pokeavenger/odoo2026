import { Router } from 'express';
import { getAllFuelLogs, getFuelLogById, createFuelLog, updateFuelLog, deleteFuelLog } from '../controller/fuel.controller.js';
import { validateFuelLog } from '../validation/fuel.validator.js';
import { verifyToken, requireRoles } from '../middleware/auth.middleware.js';

const router = Router();

router.use(verifyToken);

router.get('/', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getAllFuelLogs);
router.get('/:id', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getFuelLogById);

router.post('/', requireRoles('Fleet Manager', 'Driver', 'Financial Analyst'), validateFuelLog, createFuelLog);
router.put('/:id', requireRoles('Fleet Manager', 'Driver', 'Financial Analyst'), validateFuelLog, updateFuelLog);
router.delete('/:id', requireRoles('Fleet Manager', 'Financial Analyst'), deleteFuelLog);

export default router;
