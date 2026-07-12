import { Router } from 'express';
import { getAllDrivers, getDriverById, createDriver, updateDriver, deleteDriver } from '../controller/driver.controller.js';
import { validateDriver } from '../validation/driver.validator.js';
import { verifyToken, requireRoles } from '../middleware/auth.middleware.js';

const router = Router();

router.use(verifyToken);

router.get('/', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getAllDrivers);
router.get('/:id', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getDriverById);

router.post('/', requireRoles('Fleet Manager', 'Safety Officer'), validateDriver, createDriver);
router.put('/:id', requireRoles('Fleet Manager', 'Safety Officer'), validateDriver, updateDriver);
router.delete('/:id', requireRoles('Fleet Manager'), deleteDriver);

export default router;
