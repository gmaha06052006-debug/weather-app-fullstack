import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import weatherRoutes from './routes/weather.routes';

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors());

// Rate Limiting (Global backup, though we will implement specific per-key limiting)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body Parser
app.use(express.json());

// Routes
app.use('/', weatherRoutes);

// Basic Health Check
app.get('/health', (req, res) => {
    res.json({ message: "Weather API is running", status: "OK" });
});

export default app;
