import { Router } from 'express';
import { getAllExpenses, getExpenseById, createExpense, updateExpense, deleteExpense } from '../controller/expense.controller.js';
import { validateExpense } from '../validation/expense.validator.js';
import { verifyToken, requireRoles } from '../middleware/auth.middleware.js';

const router = Router();

router.use(verifyToken);

router.get('/', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getAllExpenses);
router.get('/:id', requireRoles('Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'), getExpenseById);

router.post('/', requireRoles('Fleet Manager', 'Financial Analyst'), validateExpense, createExpense);
router.put('/:id', requireRoles('Fleet Manager', 'Financial Analyst'), validateExpense, updateExpense);
router.delete('/:id', requireRoles('Fleet Manager', 'Financial Analyst'), deleteExpense);

export default router;
