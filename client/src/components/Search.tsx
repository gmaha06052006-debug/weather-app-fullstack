import { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';

interface SearchProps {
    onSearch: (city: string) => void;
    loading: boolean;
}

export const Search = ({ onSearch, loading }: SearchProps) => {
    const [city, setCity] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (city.trim()) {
            onSearch(city);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative w-full max-w-md mx-auto mb-10 fade-in" style={{ animationDelay: '0.1s' }}>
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
    );
};
