import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.route.js';
import vehicleRoutes from './routes/vehicle.route.js';
import driverRoutes from './routes/driver.route.js';
import tripRoutes from './routes/trip.route.js';
import maintenanceRoutes from './routes/maintenance.route.js';
import fuelRoutes from './routes/fuel.route.js';
import expenseRoutes from './routes/expense.route.js';
import reportRoutes from './routes/report.route.js';
import pool from './config/database.js';
import { errorHandler } from './middleware/error.middleware.js';

const app = express();

const corsOptions = {
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());

// 1. Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.status(200).json({
      status: 'UP',
      database: 'Connected',
      timestamp: new Date(),
    });
  } catch (error) {
    return res.status(500).json({
      status: 'DOWN',
      database: 'Disconnected',
      error: error.message,
      timestamp: new Date(),
    });
  }
});

// 2. Auth routes
app.use('/api/auth', authRoutes);

// 3. Operational routes
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/maintenance', maintenanceRoutes);
app.use('/api/fuel-logs', fuelRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/reports', reportRoutes);

// Global Error Handler Middleware
app.use(errorHandler);


export default app;
