import { type Request, type Response, type NextFunction } from 'express';
import { ZodObject, ZodError } from 'zod';
import logger from '../lib/logger.js';

export const validate = (schema: ZodObject<any>) => (req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      logger.warn('Validation failed', { 
        path: req.path,
        method: req.method,
        ip: req.ip,
        issues: error.issues 
      });
      
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: error.issues,
      });
    }
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
};
