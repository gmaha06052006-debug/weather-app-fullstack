import { useState } from 'react';
import { Search as SearchIcon, MapPin } from 'lucide-react';

interface SearchProps {
    onSearch: (city: string) => void;
    onLocationRequest: () => void;
    loading: boolean;
}

export const Search = ({ onSearch, onLocationRequest, loading }: SearchProps) => {
    const [city, setCity] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (city.trim()) {
            onSearch(city);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto mb-10 fade-in" style={{ animationDelay: '0.1s' }}>
            <form onSubmit={handleSubmit} className="relative mb-3">
                <input
                    type="text"
                    placeholder="Search City..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    disabled={loading}
                    className="search-input placeholder-gray-400"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                    <SearchIcon size={24} />
                </button>
            </form>

            <button
                onClick={onLocationRequest}
                disabled={loading}
                className="flex items-center gap-2 text-sm text-accent hover:text-white transition-colors px-4 py-2 bg-white/5 rounded-full mx-auto"
            >
                <MapPin size={16} />
                Use My Location
            </button>
        </div>
    );
};
