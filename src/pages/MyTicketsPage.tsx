import { useEffect, useState } from 'react';
import { busApi } from '../services/busApi';

interface Ticket {
  id: number;
  busId: number;
  busNumber: string;
  routeName: string;
  seatNumber: string;
  price: number;
  bookingTime: string;
  status: string;
}

export const MyTicketsPage = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [payingId, setPayingId] = useState<number | null>(null);

  useEffect(() => {
    const fetchTickets = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await busApi.getMyTickets();
        setTickets(data);
      } catch (err: any) {
        console.error(err);
        if (err?.response?.status === 401) {
          setError('You must be logged in to view your tickets.');
        } else {
          setError('Failed to load tickets.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  const handlePay = async (ticketId: number) => {
    setPayingId(ticketId);
    setError(null);
    try {
      // simple fake payment: call backend and mark as paid
      const res = await busApi.payForTicket(ticketId);
      setTickets((prev) => prev.map((t) => (t.id === ticketId ? res : t)));
    } catch (err) {
      console.error(err);
      setError('Payment failed. Please try again.');
    } finally {
      setPayingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">My Tickets</h1>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}
        {loading ? (
          <p>Loading tickets...</p>
        ) : tickets.length === 0 ? (
          <p className="text-gray-600">You have no tickets yet.</p>
        ) : (
          <div className="space-y-4">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="bg-white rounded-lg shadow p-4 flex flex-col md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-semibold text-gray-800">
                    Bus {ticket.busNumber} &mdash; {ticket.routeName}
                  </p>
                  <p className="text-sm text-gray-600">
                    Seat: {ticket.seatNumber} &bull; Price: ${ticket.price.toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500">
                    Booked at: {new Date(ticket.bookingTime).toLocaleString()}
                  </p>
                </div>
                <div className="mt-3 md:mt-0 flex items-center space-x-3">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      ticket.status === 'PAID'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {ticket.status}
                  </span>
                  {ticket.status !== 'PAID' && (
                    <button
                      onClick={() => handlePay(ticket.id)}
                      disabled={payingId === ticket.id}
                      className="bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white text-sm font-medium px-3 py-1 rounded"
                    >
                      {payingId === ticket.id ? 'Processing...' : 'Pay'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

