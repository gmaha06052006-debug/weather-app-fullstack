import axios from 'axios';
import NodeCache from 'node-cache';
import dotenv from 'dotenv';

dotenv.config();

const cache = new NodeCache({ stdTTL: 600 }); // 10 minutes TTL

interface WeatherData {
    location: string;
    temperature: number;
    humidity: number;
    wind: number;
    description: string;
}

interface AirQualityData {
    aqi: number; // 1 = Good, 5 = Very Poor
    co: number;
    no2: number;
    o3: number;
}

interface CitySearchResult {
    name: string;
    lat: number;
    lon: number;
    country: string;
    state?: string;
}

export class WeatherService {
    private apiKey: string;
    private baseUrl: string = 'https://api.openweathermap.org/data/2.5';

    constructor() {
        this.apiKey = process.env.WEATHER_API_KEY || '';
    }

    private getCacheKey(prefix: string, identifier: string): string {
        return `${prefix}:${identifier.toLowerCase()}`;
    }

    // Fetch Current Weather by City
    async getWeatherByCity(city: string): Promise<WeatherData> {
        const cacheKey = this.getCacheKey('weather_city', city);
        const cachedData = cache.get<WeatherData>(cacheKey);

        if (cachedData) {
            return cachedData;
        }

        try {
            const response = await axios.get(`${this.baseUrl}/weather`, {
                params: {
                    q: city,
                    appid: this.apiKey,
                    units: 'metric'
                }
            });

            const data = this.transformCurrentWeather(response.data);
            cache.set(cacheKey, data);
            return data;
        } catch (error) {
            this.handleError(error);
            throw error;
        }
    }

    // Fetch Current Weather by Lat/Lon
    async getWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
        const identifier = `${lat}_${lon}`;
        const cacheKey = this.getCacheKey('weather_coords', identifier);
        const cachedData = cache.get<WeatherData>(cacheKey);

        if (cachedData) {
            return cachedData;
        }

        try {
            const response = await axios.get(`${this.baseUrl}/weather`, {
                params: {
                    lat,
                    lon,
                    appid: this.apiKey,
                    units: 'metric'
                }
            });

            const data = this.transformCurrentWeather(response.data);
            cache.set(cacheKey, data);
            return data;
        } catch (error) {
            this.handleError(error);
            throw error;
        }
    }

    // Fetch Forecast
    async getForecast(city: string, days: number = 3): Promise<any> {
        const cacheKey = this.getCacheKey('forecast', city);
        const cachedData = cache.get(cacheKey);

        if (cachedData) {
            return cachedData;
        }

        try {
            // cnt param controls number of "timestamps" for forecast in free API (3 hr steps), 
            // but daily forecast api might be paid. 
            // User asked for "3-day forecast". 
            // Standard free API is 5 day / 3 hour. We can just list the first N items or aggregate.
            // However, typical interpretation for free api is just returning the list.
            // Let's use the 'forecast' endpoint.

            const response = await axios.get(`${this.baseUrl}/forecast`, {
                params: {
                    q: city,
                    appid: this.apiKey,
                    units: 'metric',
                    cnt: days * 8 // approx 8 chunks of 3 hours per day
                }
            });

            // Simple transformation: map the list
            const data = {
                city: response.data.city.name,
                count: response.data.cnt,
                list: response.data.list.map((item: any) => ({
                    date: item.dt_txt,
                    temperature: item.main.temp,
                    humidity: item.main.humidity,
                    weather: item.weather[0].description
                }))
            };

            cache.set(cacheKey, data);
            return data;
        } catch (error) {
            this.handleError(error);
            throw error;
        }
    }

    // Fetch Air Quality
    async getAirQuality(lat: number, lon: number): Promise<AirQualityData> {
        const identifier = `${lat}_${lon}`;
        const cacheKey = this.getCacheKey('aqi', identifier);
        const cachedData = cache.get<AirQualityData>(cacheKey);

        if (cachedData) {
            return cachedData;
        }

        try {
            const response = await axios.get(`${this.baseUrl}/air_pollution`, {
                params: {
                    lat,
                    lon,
                    appid: this.apiKey
                }
            });

            const item = response.data.list[0];
            const data: AirQualityData = {
                aqi: item.main.aqi,
                co: item.components.co,
                no2: item.components.no2,
                o3: item.components.o3
            };

            cache.set(cacheKey, data);
            return data;
        } catch (error) {
            this.handleError(error);
            throw error;
        }
    }

    // Search Cities (Geocoding)
    async searchCities(query: string): Promise<CitySearchResult[]> {
        const cacheKey = this.getCacheKey('geo_search', query);
        const cachedData = cache.get<CitySearchResult[]>(cacheKey);

        if (cachedData) {
            return cachedData;
        }

        try {
            // Use the Geocoding API (it has a slightly different base URL structure usually, 
            // but OpenWeatherMap often supports it under http://api.openweathermap.org/geo/1.0/direct)
            // We need to be careful with the baseURL. The existing baseUrl is /data/2.5.
            // We will construct the geo url separately.

            const geoUrl = 'http://api.openweathermap.org/geo/1.0/direct';

            const response = await axios.get(geoUrl, {
                params: {
                    q: query,
                    limit: 5,
                    appid: this.apiKey
                }
            });

            const data: CitySearchResult[] = response.data.map((item: any) => ({
                name: item.name,
                lat: item.lat,
                lon: item.lon,
                country: item.country,
                state: item.state
            }));

            cache.set(cacheKey, data);
            return data;
        } catch (error) {
            // Geocoding errors shouldn't crash everything, return empty
            console.error("Geocoding error:", error);
            return [];
        }
    }

    private transformCurrentWeather(data: any): WeatherData {
        return {
            location: data.name,
            temperature: data.main.temp,
            humidity: data.main.humidity,
            wind: data.wind.speed,
            description: data.weather[0].description
        };
    }

    private handleError(error: any) {
        if (axios.isAxiosError(error)) {
            if (error.response?.status === 404) {
                throw new Error('City not found');
            }
            throw new Error(error.response?.data?.message || 'External API Error');
        }
        throw new Error('Internal Service Error');
    }
}
