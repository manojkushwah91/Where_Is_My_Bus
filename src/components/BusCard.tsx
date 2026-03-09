import { useNavigate } from 'react-router-dom';
import { MapPin, User, Navigation } from 'lucide-react';
import { Bus } from '../types/bus';

interface BusCardProps {
  bus: Bus;
}

export const BusCard = ({ bus }: BusCardProps) => {
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'delayed':
        return 'bg-yellow-100 text-yellow-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-1">
            Bus {bus.number}
          </h3>
          <p className="text-gray-600 flex items-center">
            <Navigation className="w-4 h-4 mr-1" />
            {bus.route.name}
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
            bus.status
          )}`}
        >
          {bus.status}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-700">
          <User className="w-4 h-4 mr-2 text-gray-400" />
          <span className="text-sm">Driver: {bus.driver}</span>
        </div>
        {bus.nextStop && (
          <div className="flex items-center text-gray-700">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
            <span className="text-sm">Next Stop: {bus.nextStop.name}</span>
          </div>
        )}
      </div>

      <button
        onClick={() => navigate(`/track/${bus.id}`)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Track Bus
      </button>
    </div>
  );
};
