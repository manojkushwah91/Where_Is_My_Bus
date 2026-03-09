import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Bus } from '../types/bus';
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
  bus: Bus;
}

const busIcon = new Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const stopIcon = new Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [20, 33],
  iconAnchor: [10, 33],
  popupAnchor: [1, -28],
  shadowSize: [33, 33]
});

export const MapView = ({ bus }: MapViewProps) => {
  const center: [number, number] = [
    bus.currentLocation.latitude,
    bus.currentLocation.longitude
  ];

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
      {/* Cast Leaflet components to any to keep typings simple */}
      {(() => {
        const AnyMapContainer = MapContainer as any;
        const AnyTileLayer = TileLayer as any;
        const AnyPolyline = Polyline as any;
        const AnyMarker = Marker as any;
        const AnyCircle = Circle as any;

        return (
          <AnyMapContainer
            center={center}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
            className="z-0"
          >
            <AnyTileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            <AnyPolyline
              positions={bus.route.path}
              color="blue"
              weight={3}
              opacity={0.6}
            />

            {bus.route.stops.map((stop) => (
              <AnyMarker
                key={stop.id}
                position={[stop.latitude, stop.longitude]}
                icon={stopIcon}
              >
                <Popup>
                  <div className="text-center">
                    <p className="font-semibold">{stop.name}</p>
                    {stop.eta && <p className="text-sm text-gray-600">ETA: {stop.eta}</p>}
                  </div>
                </Popup>
              </AnyMarker>
            ))}

            <AnyMarker
              position={[bus.currentLocation.latitude, bus.currentLocation.longitude]}
              icon={busIcon}
            >
              <Popup>
                <div className="text-center">
                  <p className="font-semibold">Bus {bus.number}</p>
                  <p className="text-sm text-gray-600">{bus.route.name}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Last updated: {new Date(bus.currentLocation.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </Popup>
            </AnyMarker>

            <AnyCircle
              center={[bus.currentLocation.latitude, bus.currentLocation.longitude]}
              radius={50}
              pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 0.1 }}
            />
          </AnyMapContainer>
        );
      })()}
    </div>
  );
};
