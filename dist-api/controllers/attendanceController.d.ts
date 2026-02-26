import { type Request, type Response } from 'express';
export declare const markAttendance: (req: Request, res: Response) => Promise<void>;
export declare const getAttendance: (req: Request, res: Response) => Promise<void>;
