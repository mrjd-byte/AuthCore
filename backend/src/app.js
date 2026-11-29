import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration using environment variable for frontend origin
const corsOrigin = process.env.CLIENT_URL || process.env.CORS_ORIGIN || 'http://localhost:3000';
app.use(
  cors({
    origin: corsOrigin,
    credentials: true,
  })
);

// Request parsing middleware
app.use(express.json());
app.use(cookieParser());

// Health-check route
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'AuthCore API is running',
    data: {
      service: 'AuthCore Backend',
      status: 'healthy',
    },
  });
});

export default app;
