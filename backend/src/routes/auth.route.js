import { Router } from 'express';
import { register, login, me, logout } from '../controller/auth.controller.js';
import { validateRegister, validateLogin } from '../validation/auth.validator.js';
import { verifyToken } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.get('/me', verifyToken, me);
router.get('/logout', logout);

export default router;
