import { create } from 'zustand';

export type Booking = {
  id: string;
  serviceName: string;
  price: number;
  date: string;
  time: string;
  address: string;
  status: 'Upcoming' | 'Cancelled';
};

type BookingState = {
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'status'>) => void;
  cancelBooking: (id: string) => void;
};

export const useBookingStore = create<BookingState>((set) => ({
  bookings: [],
  addBooking: (booking) =>
    set((state) => ({
      bookings: [{ ...booking, id: Date.now().toString(), status: 'Upcoming' }, ...state.bookings],
    })),
  cancelBooking: (id) =>
    set((state) => ({
      bookings: state.bookings.map((b) => (b.id === id ? { ...b, status: 'Cancelled' } : b)),
    })),
}));