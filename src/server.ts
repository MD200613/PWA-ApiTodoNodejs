import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import yaml from 'yamljs';
import dotenv from 'dotenv';
import path from 'path';

import { createTodoRoutes } from './routes/todo.routes';
import { createHealthRoutes } from './routes/health.routes';
import { errorHandler } from './middleware/error.middleware';
import { createUserRoutes } from './routes/user.routes';
import { createBedroomRoutes } from './routes/bedroom.routes';
import cookieParser from 'cookie-parser';
import { createReservationRoutes } from './routes/reservation.routes';

dotenv.config();

export const app = express();
const port = process.env.PORT || 3001;

app.use(helmet());
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(cookieParser());

app.use('/api', createTodoRoutes());
app.use('/api/user', createUserRoutes());
app.use('/api/bedroom', createBedroomRoutes());
app.use('/api/reservation', createReservationRoutes());
app.use('/', createHealthRoutes());

app.get('/ping',  (req, res) => {
  res.json({ message: 'pong', timestamp: new Date().toISOString() });
});

if(process.env.NODE_ENV !== 'production') {
  const swaggerDocument = yaml.load(path.resolve('swagger.yml'));
  app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}

app.use(errorHandler);

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
  console.log(`📚 API Documentation available at http://localhost:${port}/swagger`);
  console.log(`❤️  Health check available at http://localhost:${port}/health`);
  console.log(`🏓 Ping endpoint available at http://localhost:${port}/ping`);
});