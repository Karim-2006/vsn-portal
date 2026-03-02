import type { Request, Response } from 'express';
export declare const getTopBatsmen: (req: Request, res: Response) => Promise<void>;
export declare const getTopBowlers: (req: Request, res: Response) => Promise<void>;
export declare const getPublicMatches: (req: Request, res: Response) => Promise<void>;
export declare const getPublicMatchById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
