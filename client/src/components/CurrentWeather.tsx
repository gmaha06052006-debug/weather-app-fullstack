import { Cloud, Droplets, Wind } from 'lucide-react';
import type { WeatherData } from '../hooks/useWeather';

export const CurrentWeather = ({ data }: { data: WeatherData }) => {
    return (
        <div className="glass-panel p-8 mb-8 text-center fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl font-light mb-2">{data.location}</h2>
            <p className="text-xl capitalize text-gray-300 mb-6">{data.description}</p>

            <div className="text-8xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400">
                {Math.round(data.temperature)}°
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div className="flex flex-col items-center gap-2">
                    <Droplets className="text-blue-400" size={24} />
                    <span className="text-sm text-gray-300">Humidity</span>
                    <span className="font-semibold">{data.humidity}%</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <Wind className="text-gray-400" size={24} />
                    <span className="text-sm text-gray-300">Wind</span>
                    <span className="font-semibold">{data.wind} m/s</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <Cloud className="text-gray-300" size={24} />
                    <span className="text-sm text-gray-300">Conditions</span>
                    <span className="font-semibold text-sm capitalize">{data.description}</span>
                </div>
            </div>
        </div>
    );
};
