import { useState, useEffect } from 'react';
import { SearchBar } from '../components/SearchBar';
import { BusCard } from '../components/BusCard';
import { Bus } from '../types/bus';
import { busApi } from '../services/busApi';
import { Loader2 } from 'lucide-react';

export const HomePage = () => {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [filteredBuses, setFilteredBuses] = useState<Bus[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        setLoading(true);
        const data = await busApi.getAllBuses();
        setBuses(data);
        setFilteredBuses(data);
      } catch (err) {
        setError('Failed to load buses. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBuses();
  }, []);

  useEffect(() => {
    const searchBuses = async () => {
      if (searchQuery.trim() === '') {
        setFilteredBuses(buses);
      } else {
        const results = await busApi.searchBuses(searchQuery);
        setFilteredBuses(results);
      }
    };

    const debounce = setTimeout(() => {
      searchBuses();
    }, 300);

    return () => clearTimeout(debounce);
  }, [searchQuery, buses]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Track Your Bus in Real-Time
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Search for a bus and get live location updates
          </p>
          <div className="flex justify-center">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search by bus number or route..."
            />
          </div>
        </div>

        {loading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 text-center">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                Available Buses
                <span className="ml-2 text-lg font-normal text-gray-600">
                  ({filteredBuses.length} {filteredBuses.length === 1 ? 'bus' : 'buses'})
                </span>
              </h2>
            </div>

            {filteredBuses.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">
                  No buses found matching "{searchQuery}"
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBuses.map((bus) => (
                  <BusCard key={bus.id} bus={bus} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
