import { createContext, useContext, useState, useEffect } from 'react';

const BookingContext = createContext(null);

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('bus_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('bus_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (passenger) => {
    const newBooking = {
      ...passenger,
      id: Date.now().toString(36) + Math.random().toString(36).substring(2),
      date: new Date().toISOString()
    };
    setBookings(prev => [...prev, newBooking]);
  };

  const updateBooking = (id, updatedDetails) => {
    setBookings(prev => prev.map(booking => 
      booking.id === id ? { ...booking, ...updatedDetails } : booking
    ));
  };

  const deleteBooking = (id) => {
    setBookings(prev => prev.filter(booking => booking.id !== id));
  };

  const isSeatTaken = (seatNumber) => {
    return bookings.some(b => b.seatNumber === seatNumber);
  };

  return (
    <BookingContext.Provider value={{ 
      bookings, 
      addBooking, 
      updateBooking, 
      deleteBooking,
      isSeatTaken 
    }}>
      {children}
    </BookingContext.Provider>
  );
};
