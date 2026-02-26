import morgan, { type StreamOptions } from 'morgan';
import logger from '../lib/logger.js';

const stream: StreamOptions = {
  write: (message) => logger.http(message.trim()),
};

const skip = () => {
  const env = process.env.NODE_ENV || 'development';
  // Don't skip in production to ensure we have logs for all requests
  return false;
};

morgan.token('id', (req: any) => req.id);

const morganMiddleware = morgan(
  ':id :method :url :status :res[content-length] - :response-time ms',
  { stream, skip }
);

export default morganMiddleware;
