import { type Request, type Response, type NextFunction } from 'express';
import crypto from 'crypto';

export const requestId = (req: Request, res: Response, next: NextFunction) => {
  const reqId = req.get('X-Request-Id') || crypto.randomUUID();
  
  // Store it in request for later use (e.g., in logger)
  (req as any).id = reqId;
  
  // Set it in response header
  res.set('X-Request-Id', reqId);
  
  next();
};
