import axios from 'axios';

const API_KEY = import.meta.env.VITE_APP_API_KEY || 'my-secret-api-key';

const api = axios.create({
    baseURL: '/api',
    headers: {
        'x-api-key': API_KEY,
    },
});

export const weatherService = {
    getCurrentWeather: async (city: string) => {
        const response = await api.get(`/weather?city=${city}`);
        return response.data;
    },

    getForecast: async (city: string) => {
        const response = await api.get(`/forecast/daily?city=${city}&days=3`);
        return response.data;
    }
};
