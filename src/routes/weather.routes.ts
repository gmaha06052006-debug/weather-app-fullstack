import { Router } from 'express';
import { WeatherController } from '../controllers/weather.controller';
import { apiKeyAuth } from '../middlewares/auth.middleware';
import { apiLimiter } from '../middlewares/rateLimit.middleware';

const router = Router();

// Apply Auth and Rate Limit to all weather routes
router.use(apiKeyAuth);
router.use(apiLimiter);

router.get('/weather', WeatherController.getWeather);
router.get('/forecast/daily', WeatherController.getForecast);

export default router;
