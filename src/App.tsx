import { Routes, Route, Navigate } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import Reservation from './pages/Reservation';
import Dashboard from './pages/Dashboard';
import Navbar from './Layout/Navbar';

function App() {
  return (
    <BookingProvider>
      <div>
        <Navbar />
          <Routes>
            <Route path="/" element={<Navigate to="/reservation" replace />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
      </div>
    </BookingProvider>
  );
}

export default App;
