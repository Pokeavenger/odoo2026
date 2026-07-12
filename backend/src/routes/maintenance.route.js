import { Router } from 'express';
import { getAllMaintenance, getMaintenanceById, createMaintenance, updateMaintenance, deleteMaintenance } from '../controller/maintenance.controller.js';
import { validateMaintenance } from '../validation/maintenance.validator.js';
import { verifyToken, requireRoles } from '../middleware/auth.middleware.js';

const router = Router();

router.use(verifyToken);

router.get('/', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getAllMaintenance);
router.get('/:id', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getMaintenanceById);

router.post('/', requireRoles('Fleet Manager', 'Safety Officer'), validateMaintenance, createMaintenance);
router.put('/:id', requireRoles('Fleet Manager', 'Safety Officer'), validateMaintenance, updateMaintenance);
router.delete('/:id', requireRoles('Fleet Manager'), deleteMaintenance);

export default router;
