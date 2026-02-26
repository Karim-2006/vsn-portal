import { type Request, type Response } from 'express';
export declare const saveFormImport: (req: Request, res: Response) => Promise<void>;
export declare const getFormImports: (req: Request, res: Response) => Promise<void>;
export declare const toggleFormVisibility: (req: Request, res: Response) => Promise<void>;
export declare const deleteFormImport: (req: Request, res: Response) => Promise<void>;
export declare const getPublicForms: (req: Request, res: Response) => Promise<void>;
