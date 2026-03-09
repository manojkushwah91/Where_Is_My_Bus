import { useParams, useNavigate } from 'react-router-dom';
import { useBusTracking } from '../hooks/useBusTracking';
import { MapView } from '../components/MapView';
import { BusDetailsPanel } from '../components/BusDetailsPanel';
import { Loader2, ArrowLeft } from 'lucide-react';

export const TrackingPage = () => {
  const { busId } = useParams<{ busId: string }>();
  const navigate = useNavigate();
  const { bus, loading, error } = useBusTracking(busId || null);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Loading bus information...</p>
        </div>
      </div>
    );
  }

  if (error || !bus) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
          <div className="text-center">
            <p className="text-red-600 text-lg font-semibold mb-4">
              {error || 'Bus not found'}
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Home</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-[600px]">
            <MapView bus={bus} />
          </div>

          <div className="lg:col-span-1">
            <BusDetailsPanel bus={bus} />
            <button
              onClick={() => navigate(`/tickets/book/${bus.id}`)}
              className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Book Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
