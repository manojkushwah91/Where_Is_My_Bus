export interface BusLocation {
  latitude: number;
  longitude: number;
  timestamp: string;
}

export interface Stop {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  eta?: string;
}

export interface Route {
  id: string;
  name: string;
  stops: Stop[];
  path: [number, number][];
}

export interface Bus {
  id: string;
  number: string;
  route: Route;
  driver: string;
  currentLocation: BusLocation;
  nextStop?: Stop;
  status: 'active' | 'inactive' | 'delayed';
}
