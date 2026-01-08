import { useWeather } from './hooks/useWeather';
import { Search } from './components/Search';
import { CurrentWeather } from './components/CurrentWeather';
import { Forecast } from './components/Forecast';
import { AirQuality } from './components/AirQuality';
import { ForecastChart } from './components/ForecastChart';
import { Loader2 } from 'lucide-react';

function App() {
  const { weather, forecast, aqi, loading, error, fetchWeather, getUserLocation } = useWeather();

  return (
    <div className="min-h-screen py-10 px-4 flex flex-col items-center justify-start overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(60,60,100,0.5),transparent_70%)] pointer-events-none" />

      <h1 className="text-4xl md:text-5xl font-bold mb-10 tracking-tight text-center z-10">
        Weather<span className="text-accent">Pro</span>
      </h1>

      <div className="container z-10">
        <Search
          onSearch={fetchWeather}
          onLocationRequest={getUserLocation}
          loading={loading}
        />

        {error && (
          <div className="glass-panel p-4 text-red-300 bg-red-500/10 border-red-500/30 text-center mb-6">
            {error}
          </div>
        )}

        {loading && (
          <div className="flex justify-center my-20">
            <Loader2 className="animate-spin text-accent" size={48} />
          </div>
        )}

        {!loading && weather && (
          <>
            <CurrentWeather data={weather} />

            {aqi && <AirQuality data={aqi} />}

            {forecast && (
              <>
                <ForecastChart data={forecast} />
                <Forecast data={forecast} />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
