import { Router } from 'express';
import { WeatherController } from '../controllers/weather.controller';
import { apiKeyAuth } from '../middlewares/auth.middleware';
import { apiLimiter } from '../middlewares/rateLimit.middleware';

const router = Router();

// Apply Auth and Rate Limit to all weather routes
router.use(apiKeyAuth);
router.use(apiLimiter);

// Specific sub-paths first to avoid conflict if we had wildcards (though we don't here)
router.get('/weather/air_quality', WeatherController.getAirQuality);
router.get('/weather/search', WeatherController.searchCities);

router.get('/weather', WeatherController.getWeather);
router.get('/forecast/daily', WeatherController.getForecast);

export default router;
