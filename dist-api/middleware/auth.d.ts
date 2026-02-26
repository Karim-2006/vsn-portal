import { type Request, type Response, type NextFunction } from 'express';
interface UserPayload {
    userId: string;
    role: string;
}
declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}
export declare const authenticateToken: (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>>;
export declare const authorize: (roles: string[]) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>>;
export declare const requireRole: (role: string) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>>;
export {};
