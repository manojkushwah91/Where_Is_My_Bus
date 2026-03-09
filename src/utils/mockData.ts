import { Bus, Route } from '../types/bus';

export const mockRoutes: Route[] = [
  {
    id: '1',
    name: 'Downtown - Airport',
    stops: [
      { id: 's1', name: 'Central Station', latitude: 40.7128, longitude: -74.0060 },
      { id: 's2', name: 'City Hall', latitude: 40.7143, longitude: -74.0070 },
      { id: 's3', name: 'Shopping Mall', latitude: 40.7180, longitude: -74.0100 },
      { id: 's4', name: 'University Campus', latitude: 40.7220, longitude: -74.0140 },
      { id: 's5', name: 'Airport Terminal', latitude: 40.7280, longitude: -74.0200 },
    ],
    path: [
      [40.7128, -74.0060],
      [40.7143, -74.0070],
      [40.7180, -74.0100],
      [40.7220, -74.0140],
      [40.7280, -74.0200],
    ],
  },
  {
    id: '2',
    name: 'North Loop',
    stops: [
      { id: 's6', name: 'Main Street', latitude: 40.7300, longitude: -74.0050 },
      { id: 's7', name: 'Park Avenue', latitude: 40.7350, longitude: -74.0080 },
      { id: 's8', name: 'Highland Station', latitude: 40.7400, longitude: -74.0120 },
      { id: 's9', name: 'Riverside', latitude: 40.7450, longitude: -74.0160 },
    ],
    path: [
      [40.7300, -74.0050],
      [40.7350, -74.0080],
      [40.7400, -74.0120],
      [40.7450, -74.0160],
    ],
  },
];

export const mockBuses: Bus[] = [
  {
    id: '1',
    number: 'B-101',
    route: mockRoutes[0],
    driver: 'John Smith',
    currentLocation: {
      latitude: 40.7150,
      longitude: -74.0075,
      timestamp: new Date().toISOString(),
    },
    nextStop: mockRoutes[0].stops[2],
    status: 'active',
  },
  {
    id: '2',
    number: 'B-102',
    route: mockRoutes[0],
    driver: 'Sarah Johnson',
    currentLocation: {
      latitude: 40.7200,
      longitude: -74.0120,
      timestamp: new Date().toISOString(),
    },
    nextStop: mockRoutes[0].stops[3],
    status: 'active',
  },
  {
    id: '3',
    number: 'B-201',
    route: mockRoutes[1],
    driver: 'Mike Davis',
    currentLocation: {
      latitude: 40.7325,
      longitude: -74.0065,
      timestamp: new Date().toISOString(),
    },
    nextStop: mockRoutes[1].stops[1],
    status: 'active',
  },
  {
    id: '4',
    number: 'B-202',
    route: mockRoutes[1],
    driver: 'Emily Wilson',
    currentLocation: {
      latitude: 40.7425,
      longitude: -74.0140,
      timestamp: new Date().toISOString(),
    },
    nextStop: mockRoutes[1].stops[3],
    status: 'active',
  },
];

export const simulateBusMovement = (bus: Bus): Bus => {
  const variation = 0.0005;
  return {
    ...bus,
    currentLocation: {
      latitude: bus.currentLocation.latitude + (Math.random() - 0.5) * variation,
      longitude: bus.currentLocation.longitude + (Math.random() - 0.5) * variation,
      timestamp: new Date().toISOString(),
    },
  };
};
