import { useState } from 'react';
import { weatherService } from '../services/weather';

export interface WeatherData {
    location: string;
    temperature: number;
    humidity: number;
    wind: number;
    description: string;
}

export interface ForecastData {
    list: Array<{
        date: string;
        temperature: number;
        humidity: number;
        weather: string;
    }>;
}

export const useWeather = () => {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [forecast, setForecast] = useState<ForecastData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchWeather = async (city: string) => {
        setLoading(true);
        setError(null);
        try {
            const weatherData = await weatherService.getCurrentWeather(city);
            const forecastData = await weatherService.getForecast(city);

            setWeather(weatherData);
            setForecast(forecastData);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch weather data');
            setWeather(null);
            setForecast(null);
        } finally {
            setLoading(false);
        }
    };

    return { weather, forecast, loading, error, fetchWeather };
};
