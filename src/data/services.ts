export type Service = {
  id: string;
  name: string;
  description: string;
  price: number; // in rupees
};

export const services: Service[] = [
  { id: '1', name: 'Electrician', description: 'Wiring, switches, fans and light fittings.', price: 500 },
  { id: '2', name: 'Plumber', description: 'Leaking taps, blocked drains and pipe fitting.', price: 600 },
  { id: '3', name: 'Carpenter', description: 'Furniture repair, doors, windows and locks.', price: 700 },
  { id: '4', name: 'Painter', description: 'Wall painting and touch-ups for one room.', price: 1500 },
  { id: '5', name: 'Home cleaning', description: 'Deep cleaning of rooms, kitchen and bathroom.', price: 1200 },
  { id: '6', name: 'AC repair', description: 'AC servicing, gas check and cooling problems.', price: 1000 },
];