import { Router } from 'express';
import { getAllVehicles, getVehicleById, createVehicle, updateVehicle, deleteVehicle } from '../controller/vehicle.controller.js';
import { validateVehicle } from '../validation/vehicle.validator.js';
import { verifyToken, requireRoles } from '../middleware/auth.middleware.js';

const router = Router();

router.use(verifyToken);

router.get('/', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getAllVehicles);
router.get('/:id', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getVehicleById);

router.post('/', requireRoles('Fleet Manager'), validateVehicle, createVehicle);
router.put('/:id', requireRoles('Fleet Manager'), validateVehicle, updateVehicle);
router.delete('/:id', requireRoles('Fleet Manager'), deleteVehicle);

export default router;
