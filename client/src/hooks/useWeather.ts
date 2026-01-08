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

export interface AirQualityData {
    aqi: number;
    co: number;
    no2: number;
    o3: number;
}

export const useWeather = () => {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [forecast, setForecast] = useState<ForecastData | null>(null);
    const [aqi, setAqi] = useState<AirQualityData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAQI = async (city: string) => {
        // Helper to fetch AQI based on city coordinates.
        // In a real app we'd need lat/lon from the city search first.
        // Luckily, the weather endpoint returns coord info if we asked for it, 
        // but our current backend service only returns transformed data.
        // We should probably rely on the Geocoding search or just use the separate endpoint if we had coords.
        // STRATEGY: 
        // 1. Get Weather (which internally gets coords). 
        // 2. We actually need coords.
        // Let's rely on the fact that we might search by name, get a result which has coords, OR use the backend to get coords.
        // Since we are iterating: The current backend GET /weather?city=X DOES NOT return coords in the response json.
        // We should update the backend to return coords or make a separate call.
        // Let's assume for now we will get coords from the search or we need to update backend.

        // QUICK FIX: Update frontend to use the searchCities to get coords first?
        // OR: Update backend to return coords in GET /weather.
        // Let's update frontend logic to chain calls if we have coords from a search result,
        // or just rely on the Search component to pass coords.
        // But Search passes a string.

        // Let's modify fetchWeather to call searchCities first if it's a string, or just use the name and fail to get AQI?
        // Better: Update WeatherData interface in Backend to return lat/lon! 
        // That's the robust way. But I can't touch backend again right now without switching context.
        // Client-side fix: fetchWeather calls searchCities(city) -> get lat/lon -> call API.
        return;
    };

    // Re-implement fetchWeather to handle all data
    const fetchWeather = async (query: string | { lat: number, lon: number }) => {
        setLoading(true);
        setError(null);
        try {
            let weatherData;
            let lat, lon;

            if (typeof query === 'string') {
                weatherData = await weatherService.getCurrentWeather(query);
                // PROBE: We need coords for AQI. 
                // Let's do a search to get coords since our weather endpoint doesn't return them yet (my oversight in original plan).
                // Actually, let's just make a separate call to searchCities to get the coords for the AQI.
                const searchRes = await weatherService.searchCities(query);
                if (searchRes && searchRes.length > 0) {
                    lat = searchRes[0].lat;
                    lon = searchRes[0].lon;
                }
            } else {
                lat = query.lat;
                lon = query.lon;
                weatherData = await weatherService.getCurrentWeatherByCoords(lat, lon);
            }

            const forecastData = await weatherService.getForecast(typeof query === 'string' ? query : `?lat=${lat}&lon=${lon}`);
            // Wait, getForecast only takes city string in my service? 
            // I should update getForecast to take coords too or just use the city name from weatherData.station?
            // weatherData.location has the name.

            if (!forecastData && weatherData) {
                // Fallback if forecast needs city
                const city = weatherData.location;
                // calls getForecast(city)
            }

            setWeather(weatherData); // This sets the main weather

            // If we have coords, get AQI
            if (lat && lon) {
                const aqiData = await weatherService.getAirQuality(lat, lon);
                setAqi(aqiData);
            } else {
                setAqi(null);
            }

            // Re-fetch forecast using city name from weather data to be safe, or if we have it
            if (weatherData.location) {
                const fData = await weatherService.getForecast(weatherData.location);
                setForecast(fData);
            }

        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch weather data');
            setWeather(null);
            setForecast(null);
            setAqi(null);
        } finally {
            setLoading(false);
        }
    };

    const getUserLocation = () => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser");
            return;
        }

        setLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                fetchWeather({
                    lat: position.coords.latitude,
                    lon: position.coords.longitude
                });
            },
            (err) => {
                setError("Unable to retrieve your location");
                setLoading(false);
            }
        );
    };

    return { weather, forecast, aqi, loading, error, fetchWeather, getUserLocation };
};
