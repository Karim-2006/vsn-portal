import { type Request, type Response } from 'express';
export declare const addPerformance: (req: Request, res: Response) => Promise<void>;
export declare const getPerformance: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
