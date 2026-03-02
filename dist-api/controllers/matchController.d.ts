import { type Request, type Response } from 'express';
export declare const getAllMatches: (req: Request, res: Response) => Promise<void>;
export declare const getMatchById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const createMatch: (req: Request, res: Response) => Promise<void>;
export declare const updateMatch: (req: Request, res: Response) => Promise<void>;
export declare const addPlayerToSquad: (req: Request, res: Response) => Promise<void>;
export declare const deleteMatch: (req: Request, res: Response) => Promise<void>;
export declare const recordBall: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
