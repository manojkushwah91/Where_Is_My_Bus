import { User, Navigation, MapPin, Clock } from 'lucide-react';
import { Bus } from '../types/bus';

interface BusDetailsPanelProps {
  bus: Bus;
}

export const BusDetailsPanel = ({ bus }: BusDetailsPanelProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'delayed':
        return 'bg-yellow-500';
      case 'inactive':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      <div className="border-b pb-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-3xl font-bold text-gray-800">Bus {bus.number}</h2>
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${getStatusColor(bus.status)} animate-pulse`}></div>
            <span className="text-sm font-medium text-gray-600 capitalize">{bus.status}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-start space-x-3">
          <Navigation className="w-5 h-5 text-blue-600 mt-1" />
          <div>
            <p className="text-sm text-gray-500 font-medium">Route</p>
            <p className="text-lg text-gray-800">{bus.route.name}</p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <User className="w-5 h-5 text-blue-600 mt-1" />
          <div>
            <p className="text-sm text-gray-500 font-medium">Driver</p>
            <p className="text-lg text-gray-800">{bus.driver}</p>
          </div>
        </div>

        {bus.nextStop && (
          <div className="flex items-start space-x-3">
            <MapPin className="w-5 h-5 text-blue-600 mt-1" />
            <div>
              <p className="text-sm text-gray-500 font-medium">Next Stop</p>
              <p className="text-lg text-gray-800">{bus.nextStop.name}</p>
              {bus.nextStop.eta && (
                <p className="text-sm text-gray-600 mt-1 flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  ETA: {bus.nextStop.eta}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="bg-blue-50 rounded-lg p-4 mt-4">
          <p className="text-sm text-gray-500 font-medium mb-2">Current Location</p>
          <p className="text-sm text-gray-700">
            Lat: {bus.currentLocation.latitude.toFixed(6)}
          </p>
          <p className="text-sm text-gray-700">
            Lng: {bus.currentLocation.longitude.toFixed(6)}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Last updated: {new Date(bus.currentLocation.timestamp).toLocaleString()}
          </p>
        </div>

        <div className="border-t pt-4">
          <p className="text-sm text-gray-500 font-medium mb-2">All Stops</p>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {bus.route.stops.map((stop, index) => (
              <div
                key={stop.id}
                className={`flex items-center space-x-2 p-2 rounded ${
                  bus.nextStop?.id === stop.id ? 'bg-blue-50' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-medium">
                  {index + 1}
                </div>
                <p className="text-sm text-gray-700">{stop.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
        <p className="text-xs text-green-800 text-center">
          Location updates every 5 seconds
        </p>
      </div>
    </div>
  );
};
