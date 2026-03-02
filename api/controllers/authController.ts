import { type Request, type Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';
import logger from '../lib/logger.js';

export const register = async (req: Request, res: Response) => {
    // Registration disabled
    res.status(403).json({ 
        success: false, 
        error: 'Public registration is disabled.' 
    });
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
      include: { student: true, admin: true }
    });

    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Check for lockout
    if (user.locked_until && new Date() < user.locked_until) {
      logger.warn(`Login attempt for locked account: ${email}`);
      return res.status(403).json({ 
        success: false, 
        error: `Account locked. Try again after ${user.locked_until.toLocaleTimeString()}` 
      });
    }

    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      // Handle failed attempt
      const newFailedAttempts = (user.failed_attempts || 0) + 1;
      const updateData: any = { failed_attempts: newFailedAttempts };
      
      if (newFailedAttempts >= 5) {
        updateData.locked_until = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
        logger.warn(`Account locked due to too many failed attempts: ${email}`);
      }

      await prisma.user.update({
        where: { id: user.id },
        data: updateData
      });

      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Reset failed attempts on success
    if ((user.failed_attempts || 0) > 0 || user.locked_until) {
       await prisma.user.update({
        where: { id: user.id },
        data: { failed_attempts: 0, locked_until: null }
      });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '1d' }
    );

    const userData = {
      id: user.id,
      email: user.email,
      role: user.role,
      details: user.role === 'STUDENT' ? user.student : user.admin
    };
    
    logger.info(`User logged in successfully: ${email}`);

    res.json({ success: true, token, user: userData });
  } catch (error: any) {
    logger.error('Login error:', {
        message: error.message,
        stack: error.stack,
        name: error.name
    });
    res.status(500).json({ success: false, error: 'Login failed. Please try again later.' });
  }
};

export const me = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Not authenticated' });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      include: { student: true, admin: true }
    });

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    const userData = {
      id: user.id,
      email: user.email,
      role: user.role,
      details: user.role === 'STUDENT' ? user.student : user.admin
    };

    res.json({ success: true, user: userData });
  } catch (error: any) {
    logger.error('Me endpoint error:', {
        message: error.message,
        stack: error.stack,
        name: error.name
    });
    res.status(500).json({ success: false, error: 'Failed to fetch user' });
  }
};