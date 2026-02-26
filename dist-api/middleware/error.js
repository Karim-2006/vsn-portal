import {} from 'express';
import logger from '../lib/logger.js';
export class AppError extends Error {
    statusCode;
    isOperational;
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}
export const errorHandler = (err, req, res, _next) => {
    if (err instanceof AppError) {
        logger.warn(`Operational Error: ${err.message}`);
        return res.status(err.statusCode).json({
            success: false,
            error: err.message,
        });
    }
    logger.error(`Unexpected Error: ${err.message}`, { stack: err.stack });
    const isDev = process.env.NODE_ENV === 'development';
    res.status(500).json({
        success: false,
        error: 'Something went wrong',
        ...(isDev && { stack: err.stack }),
    });
};
