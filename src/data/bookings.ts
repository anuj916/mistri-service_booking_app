export type Booking = {
  id: string;
  serviceName: string;
  price: number; // in rupees
  date: string;
  time: string;
  address: string;
  status: 'Confirmed' | 'Cancelled';
};

// Sample data for testing the bookings screens
export const sampleBookings: Booking[] = [
  {
    id: '101',
    serviceName: 'Plumber',
    price: 600,
    date: 'Mon Jan 04',
    time: '11:00 AM',
    address: 'Main Road, Biratnagar',
    status: 'Confirmed',
  },
];