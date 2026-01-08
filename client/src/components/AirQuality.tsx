import type { AirQualityData } from '../hooks/useWeather';

export const AirQuality = ({ data }: { data: AirQualityData }) => {
    const getQualityLabel = (aqi: number) => {
        switch (aqi) {
            case 1: return { text: 'Good', color: 'text-green-400' };
            case 2: return { text: 'Fair', color: 'text-yellow-400' };
            case 3: return { text: 'Moderate', color: 'text-orange-400' };
            case 4: return { text: 'Poor', color: 'text-red-400' };
            case 5: return { text: 'Very Poor', color: 'text-red-600' };
            default: return { text: 'Unknown', color: 'text-gray-400' };
        }
    };

    const quality = getQualityLabel(data.aqi);

    return (
        <div className="glass-panel p-6 mt-4 mb-8 fade-in" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Air Quality</h3>

            <div className="flex items-center justify-between mb-6">
                <div>
                    <div className={`text-3xl font-bold ${quality.color}`}>{quality.text}</div>
                    <div className="text-sm text-gray-400">AQI Index: {data.aqi}</div>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs text-gray-400 uppercase">CO</div>
                    <div className="font-mono">{data.co.toFixed(1)}</div>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs text-gray-400 uppercase">NO2</div>
                    <div className="font-mono">{data.no2.toFixed(1)}</div>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs text-gray-400 uppercase">O3</div>
                    <div className="font-mono">{data.o3.toFixed(1)}</div>
                </div>
            </div>
        </div>
    );
};
