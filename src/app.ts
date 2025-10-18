import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { connectDB } from './config/db';
import userRoutes from './routes/User.routes';

dotenv.config();

connectDB();

const app: Express = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Routes
app.use('/api/users', userRoutes);

// Test Route
app.get('/', (req: Request, res: Response) => {
    res.send('API Running...');
});

export default app;