import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { TrackingPage } from './pages/TrackingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { TicketBookingPage } from './pages/TicketBookingPage';
import { MyTicketsPage } from './pages/MyTicketsPage';
import { AuthProvider } from './context/AuthContext';
import { RequireAuth } from './components/RequireAuth';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-100">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/track/:busId" element={<TrackingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/tickets/book/:busId"
              element={
                <RequireAuth>
                  <TicketBookingPage />
                </RequireAuth>
              }
            />
            <Route
              path="/tickets/my"
              element={
                <RequireAuth>
                  <MyTicketsPage />
                </RequireAuth>
              }
            />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
