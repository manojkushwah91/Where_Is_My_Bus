import { FormEvent, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { busApi } from '../services/busApi';
import { useAuth } from '../context/AuthContext';

export const TicketBookingPage = () => {
  const { busId } = useParams<{ busId: string }>();
  const [seatNumber, setSeatNumber] = useState('');
  const [price, setPrice] = useState(2.5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!busId) {
    return <div className="p-6 text-center">No bus selected.</div>;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const ticket = await busApi.bookTicket(Number(busId), seatNumber || 'A1', price);
      setSuccessMessage(`Ticket booked! Ticket ID: ${ticket.id}. Click "Pay" to complete.`);
    } catch (err: any) {
      console.error(err);
      if (err?.response?.status === 409) {
        setError('Selected seat is already booked. Please choose another seat.');
      } else if (err?.response?.status === 401) {
        setError('You must be logged in to book a ticket.');
      } else {
        setError('Failed to book ticket. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center text-gray-800">Book Ticket</h1>
        {user && (
          <p className="text-sm text-gray-600 mb-4 text-center">
            Booking as <span className="font-medium">{user.name}</span>
          </p>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}
        {successMessage && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-2 rounded mb-4 text-sm">
            {successMessage}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bus ID</label>
            <input
              type="text"
              value={busId}
              disabled
              className="w-full bg-gray-100 border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Seat Number (e.g. A1)
            </label>
            <input
              type="text"
              value={seatNumber}
              onChange={(e) => setSeatNumber(e.target.value)}
              placeholder="A1"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
            <input
              type="number"
              step="0.1"
              min="0"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-medium py-2 rounded-md transition-colors"
          >
            {loading ? 'Booking...' : 'Book Ticket'}
          </button>
          <button
            type="button"
            onClick={handleBack}
            className="w-full mt-2 border border-gray-300 text-gray-700 font-medium py-2 rounded-md hover:bg-gray-50 transition-colors"
          >
            Back
          </button>
        </form>
      </div>
    </div>
  );
};

