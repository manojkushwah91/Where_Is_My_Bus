import axios from 'axios';
import { Bus, BusLocation } from '../types/bus';
import { mockBuses, simulateBusMovement } from '../utils/mockData';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const USE_MOCK_DATA = true;

export const busApi = {
  getAllBuses: async (): Promise<Bus[]> => {
    if (USE_MOCK_DATA) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(mockBuses), 500);
      });
    }

    try {
      const response = await api.get<Bus[]>('/buses');
      return response.data;
    } catch (error) {
      console.error('Error fetching buses:', error);
      return mockBuses;
    }
  },

  // Auth
  registerUser: async (name: string, email: string, password: string) => {
    const response = await api.post(
      '/auth/register',
      { name, email, password },
      { headers: { 'Content-Type': 'application/json' } }
    );
    return response.data as { token: string; userId: number; name: string; email: string };
  },

  loginUser: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data as { token: string; userId: number; name: string; email: string };
  },

  // Tickets
  bookTicket: async (busId: number, seatNumber: string, price: number) => {
    const response = await api.post('/tickets/book', {
      busId,
      seatNumber,
      price,
    });
    return response.data;
  },

  getMyTickets: async () => {
    const response = await api.get('/tickets/my');
    return response.data;
  },

  payForTicket: async (ticketId: number) => {
    const response = await api.post(`/tickets/${ticketId}/pay`);
    return response.data;
  },

  getBusById: async (busId: string): Promise<Bus | null> => {
    if (USE_MOCK_DATA) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const bus = mockBuses.find(b => b.id === busId);
          resolve(bus || null);
        }, 300);
      });
    }

    try {
      const response = await api.get<Bus>(`/bus/${busId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching bus ${busId}:`, error);
      const bus = mockBuses.find(b => b.id === busId);
      return bus || null;
    }
  },

  getBusLocation: async (busId: string): Promise<BusLocation | null> => {
    try {
      const response = await api.get<BusLocation>(`/bus/${busId}/location`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching location for bus ${busId}:`, error);
      const bus = mockBuses.find(b => b.id === busId);
      if (bus) {
        const updatedBus = simulateBusMovement(bus);
        return updatedBus.currentLocation;
      }
      return null;
    }
  },

  searchBuses: async (query: string): Promise<Bus[]> => {
    if (USE_MOCK_DATA) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const filtered = mockBuses.filter(
            bus =>
              bus.number.toLowerCase().includes(query.toLowerCase()) ||
              bus.route.name.toLowerCase().includes(query.toLowerCase())
          );
          resolve(filtered);
        }, 300);
      });
    }

    try {
      const response = await api.get<Bus[]>('/buses/search', {
        params: { q: query }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching buses:', error);
      const filtered = mockBuses.filter(
        bus =>
          bus.number.toLowerCase().includes(query.toLowerCase()) ||
          bus.route.name.toLowerCase().includes(query.toLowerCase())
      );
      return filtered;
    }
  },
};
