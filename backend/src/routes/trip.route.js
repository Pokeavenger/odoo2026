import { Router } from 'express';
import { getAllTrips, getTripById, createTrip, updateTrip, updateTripStatus, deleteTrip } from '../controller/trip.controller.js';
import { validateTrip, validateTripStatus } from '../validation/trip.validator.js';
import { verifyToken, requireRoles } from '../middleware/auth.middleware.js';

const router = Router();

router.use(verifyToken);

router.get('/', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getAllTrips);
router.get('/:id', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getTripById);

router.post('/', requireRoles('Fleet Manager', 'Safety Officer'), validateTrip, createTrip);
router.put('/:id', requireRoles('Fleet Manager', 'Safety Officer'), validateTrip, updateTrip);
router.patch('/:id/status', requireRoles('Fleet Manager', 'Driver', 'Safety Officer'), validateTripStatus, updateTripStatus);
router.delete('/:id', requireRoles('Fleet Manager'), deleteTrip);

export default router;
