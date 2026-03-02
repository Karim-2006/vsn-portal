import { type Request, type Response } from 'express';
export declare const createAnnouncement: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getAnnouncements: (req: Request, res: Response) => Promise<void>;
export declare const updateAnnouncement: (req: Request, res: Response) => Promise<void>;
export declare const deleteAnnouncement: (req: Request, res: Response) => Promise<void>;
