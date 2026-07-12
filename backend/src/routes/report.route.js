import { Router } from 'express';
import { getDashboardKPIs, getVehicleOperationalCosts, getFuelEfficiency, getVehicleROI } from '../controller/report.controller.js';
import { verifyToken, requireRoles } from '../middleware/auth.middleware.js';

const router = Router();

router.use(verifyToken);
router.use(requireRoles('Fleet Manager', 'Safety Officer', 'Financial Analyst'));

router.get('/kpis', getDashboardKPIs);
router.get('/operational-costs', getVehicleOperationalCosts);
router.get('/fuel-efficiency', getFuelEfficiency);
router.get('/roi', getVehicleROI);

export default router;
