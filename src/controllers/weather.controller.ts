import type { Request, Response } from 'express';
import { WeatherService } from '../services/weather.service';

const weatherService = new WeatherService();

export class WeatherController {

    // GET /weather?city=<city> OR /weather?lat=<lat>&lon=<lon>
    static async getWeather(req: Request, res: Response) {
        const { city, lat, lon } = req.query;

        try {
            if (city) {
                const data = await weatherService.getWeatherByCity(String(city));
                res.json(data);
            } else if (lat && lon) {
                const data = await weatherService.getWeatherByCoords(Number(lat), Number(lon));
                res.json(data);
            } else {
                res.status(400).json({ error: 'Bad Request', message: 'Please provide city or lat/lon coordinates' });
            }
        } catch (error: any) {
            const status = error.message === 'City not found' ? 404 : 500;
            res.status(status).json({ error: 'Error fetching weather', message: error.message });
        }
    }

    // GET /forecast/daily?city=<city>&days=3
    static async getForecast(req: Request, res: Response) {
        const { city, days } = req.query;

        if (!city) {
            res.status(400).json({ error: 'Bad Request', message: 'City is required' });
            // Explicit return
            return;
        }

        try {
            const forecastDays = days ? Number(days) : 3;
            const data = await weatherService.getForecast(String(city), forecastDays);
            res.json(data);
        } catch (error: any) {
            res.status(500).json({ error: 'Error fetching forecast', message: error.message });
        }
    }

    // GET /weather/air_quality?lat=<lat>&lon=<lon>
    static async getAirQuality(req: Request, res: Response) {
        const { lat, lon } = req.query;

        if (!lat || !lon) {
            res.status(400).json({ error: 'Bad Request', message: 'Latitude and Longitude required' });
            return;
        }

        try {
            const data = await weatherService.getAirQuality(Number(lat), Number(lon));
            res.json(data);
        } catch (error: any) {
            res.status(500).json({ error: 'Error fetching AQI', message: error.message });
        }
    }

    // GET /weather/search?query=<query>
    static async searchCities(req: Request, res: Response) {
        const { query } = req.query;

        if (!query) {
            res.status(400).json({ error: 'Bad Request', message: 'Query string required' });
            return;
        }

        try {
            const data = await weatherService.searchCities(String(query));
            res.json(data);
        } catch (error: any) {
            res.status(500).json({ error: 'Error searching cities', message: error.message });
        }
    }
}
