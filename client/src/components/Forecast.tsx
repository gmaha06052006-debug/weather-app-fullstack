import type { ForecastData } from '../hooks/useWeather';

export const Forecast = ({ data }: { data: ForecastData }) => {
    // Filter to get roughly one forecast per day (e.g., noon) or just take the first 3 if the API returns daily
    // Our backend returns a list. If it sends 8 items per day, we skip or if it sends daily items, we just map.
    // The service implementation sends: "list": response.data.list.map(...)
    // OpenWeatherMap free forecast is 3-hour steps. 
    // Let's filter for unique days or just take the 8th, 16th, 24th item if the array is huge.
    // Assuming Backend logic sends 3 days worth of 3-hour segments = 24 items.
    // We'll pick indices 7, 15, 23 (approx noon next days)

    const dailyForecasts = [
        data.list[7],
        data.list[15],
        data.list[23]
    ].filter(Boolean); // Filter out undefined if less data

    // If dailyForecasts is empty (maybe backend sends exactly 3 items?), just use data.list
    const displayList = dailyForecasts.length > 0 ? dailyForecasts : data.list.slice(0, 3);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full fade-in" style={{ animationDelay: '0.3s' }}>
            {displayList.map((day, index) => (
                <div key={index} className="glass-panel p-6 flex flex-col items-center justify-center hover:bg-white/5 transition-colors">
                    <p className="text-gray-300 mb-2">
                        {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                    </p>
                    <div className="text-3xl font-bold mb-2">{Math.round(day.temperature)}°</div>
                    <p className="text-sm text-gray-400 capitalize">{day.weather}</p>
                </div>
            ))}
        </div>
    );
};
