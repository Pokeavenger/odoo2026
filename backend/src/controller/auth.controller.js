import * as userRepository from '../repository/user.repository.js';
import * as authService from '../service/auth.service.js';
import { issueAccessToken } from '../utils/token.util.js';
import { getAccessCookieOptions, getClearCookieOptions } from '../utils/cookie.util.js';

/**
 * Controller for registering a new user.
 */
export async function register(req, res, next) {
  try {
    const { full_name, email, password, role_name } = req.body;

    const role = await userRepository.findRoleByName(role_name);
    if (!role) {
      return res.status(400).json({ message: 'Role does not exist' });
    }

    const passwordHash = await authService.hashPassword(password);
    const user = await userRepository.createUser({
      fullName: full_name,
      email,
      passwordHash,
      roleId: role.role_id,
    });

    const token = issueAccessToken({
      id: user.user_id,
      role: role_name,
      email: user.email,
    });

    res.cookie('accessToken', token, getAccessCookieOptions());
    return res.status(201).json({
      user: {
        user_id: user.user_id,
        full_name: user.full_name,
        email: user.email,
        role_name,
        is_active: user.is_active,
        created_at: user.created_at,
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Controller for logging in a user.
 */
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    const user = await userRepository.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    if (!user.is_active) {
      return res.status(403).json({ message: 'User account is deactivated' });
    }

    const isPasswordValid = await authService.verifyPassword(user.password_hash, password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = issueAccessToken({
      id: user.user_id,
      role: user.role_name,
      email: user.email,
    });

    res.cookie('accessToken', token, getAccessCookieOptions());
    return res.status(200).json({
      user: {
        user_id: user.user_id,
        full_name: user.full_name,
        email: user.email,
        role_name: user.role_name,
        is_active: user.is_active,
        created_at: user.created_at,
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Controller for getting user profile.
 */
export async function me(req, res, next) {
  try {
    const user = await userRepository.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
}

/**
 * Controller for logging out.
 */
export async function logout(req, res, next) {
  try {
    res.clearCookie('accessToken', getClearCookieOptions());
    return res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
}

export async function getAllUsers(req, res, next) {
  try {
    const users = await userRepository.findAll();
    return res.status(200).json(users);
  } catch (error) {
    next(error);
  }
}
