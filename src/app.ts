
import express, { Request, Response } from 'express';
import cors from 'cors';
import apiRoutes from './routes/index';

import { requestLogger } from './middlewares/requestLogger.middleware';
import { globalErrorHandler } from './middlewares/errorHandler.middleware';

const app = express();

app.use(requestLogger);
app.use(cors());
app.use(express.json());

app.use('/api/v1', apiRoutes);

// Health Check Endpoint
app.get('/api/v1/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'ControlLabs API operando correctamente',
    timestamp: new Date().toISOString()
  });
});

// Manejo de rutas no encontradas
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada'
  });
});

// Middleware global de errores (siempre al final)
app.use(globalErrorHandler);

export default app;
