import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { ForecastData } from '../hooks/useWeather';

export const ForecastChart = ({ data }: { data: ForecastData }) => {
    // Prep data: formatting date
    const chartData = data.list.map(item => ({
        time: new Date(item.date).toLocaleTimeString('en-US', { hour: 'numeric' }),
        temp: Math.round(item.temperature),
    })).slice(0, 8); // Just show next 24 hours (8 * 3hr)

    return (
        <div className="glass-panel p-6 mt-4 mb-4 fade-in" style={{ animationDelay: '0.35s' }}>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">24-Hour Trend</h3>
            <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ffb703" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#ffb703" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="time" stroke="#ffffff50" tick={{ fontSize: 12 }} />
                        <YAxis hide domain={['dataMin - 2', 'dataMax + 2']} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e1e2f', border: 'none', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Area type="monotone" dataKey="temp" stroke="#ffb703" fillOpacity={1} fill="url(#colorTemp)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
