import { Order, OrderStatus, StatusHistoryEntry } from '@/types/order';

// Helper to generate timestamps within the last 7 days
const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
};

const addMinutes = (date: string | Date, mins: number) => {
  const base = typeof date === 'string' ? new Date(date) : new Date(date.getTime());
  base.setMinutes(base.getMinutes() + mins);
  return base.toISOString();
};

const buildHistory = (
  finalStatus: OrderStatus,
  createdAtISO: string | Date,
  estimatedDeliveryISO?: string | Date
): StatusHistoryEntry[] => {
  const createdISO = createdAtISO instanceof Date ? createdAtISO.toISOString() : createdAtISO;
  const history: StatusHistoryEntry[] = [
    { status: 'pending', timestamp: createdISO, updatedBy: 'System' },
  ];

  if (finalStatus === 'pending') return history;

  const prepAt = addMinutes(createdISO, 10);
  history.push({ status: 'preparing', timestamp: prepAt, updatedBy: 'Kitchen' });

  if (finalStatus === 'preparing') return history;

  const readyAt = addMinutes(createdISO, 30);
  history.push({ status: 'ready', timestamp: readyAt, updatedBy: 'Kitchen' });

  if (finalStatus === 'ready') return history;

  if (finalStatus === 'cancelled') {
    const cancelledAt = addMinutes(createdISO, 20);
    history.push({ status: 'cancelled', timestamp: cancelledAt, updatedBy: 'Dashboard User' });
    return history;
  }

  // delivered
  const deliveredAt = estimatedDeliveryISO
    ? (estimatedDeliveryISO instanceof Date ? estimatedDeliveryISO.toISOString() : estimatedDeliveryISO)
    : addMinutes(createdISO, 60);
  history.push({ status: 'delivered', timestamp: deliveredAt, updatedBy: 'Courier' });
  return history;
};

const baseOrders: Order[] = [
  {
    id: '1',
    orderId: 'ORD-001',
    customerName: 'Andrei Popescu',
    customerAddress: 'Str. Calea Victoriei 10, București 010061',
    customerPhone: '+40 721 123 456',
    items: [
      { productId: 'taco-alpastor', name: 'Taco Al Pastor', quantity: 2, price: 18 },
      { productId: 'agua-horchata', name: 'Agua de Horchata', quantity: 1, price: 12 },
    ],
    totalPrice: 48,
    status: 'delivered',
    timestamp: daysAgo(1),
    createdAt: daysAgo(1),
    estimatedDeliveryTime: daysAgo(1),
    notes: 'Sună la interfon 12',
  },
  {
    id: '2',
    orderId: 'ORD-002',
    customerName: 'Maria Ionescu',
    customerAddress: 'Bd. Unirii 45, București 030167',
    customerPhone: '+40 733 555 222',
    items: [
      { productId: 'burrito-carnitas', name: 'Burrito Carnitas', quantity: 1, price: 32 },
      { productId: 'chips-guac', name: 'Chips & Guacamole', quantity: 1, price: 18 },
    ],
    totalPrice: 50,
    status: 'ready',
    timestamp: daysAgo(0),
    createdAt: daysAgo(0),
    estimatedDeliveryTime: daysAgo(0),
  },
  {
    id: '3',
    orderId: 'ORD-003',
    customerName: 'Vlad Dumitrescu',
    customerAddress: 'Str. Academiei 22, București 010014',
    customerPhone: '+40 724 888 111',
    items: [
      { productId: 'quesadilla-queso', name: 'Quesadilla de Queso', quantity: 2, price: 24 },
    ],
    totalPrice: 48,
    status: 'pending',
    timestamp: daysAgo(0),
    createdAt: daysAgo(0),
  },
  {
    id: '4',
    orderId: 'ORD-004',
    customerName: 'Ioana Marinescu',
    customerAddress: 'Str. Moșilor 120, București 020873',
    customerPhone: '+40 726 234 567',
    items: [
      { productId: 'taco-barbacoa', name: 'Taco Barbacoa', quantity: 3, price: 20 },
      { productId: 'agua-jamaica', name: 'Agua de Jamaica', quantity: 2, price: 10 },
    ],
    totalPrice: 80,
    status: 'preparing',
    timestamp: daysAgo(0),
    createdAt: daysAgo(0),
    notes: 'Fără ceapă la un taco',
  },
  {
    id: '5',
    orderId: 'ORD-005',
    customerName: 'Radu Iliescu',
    customerAddress: 'Str. Lipscani 70, București 030037',
    customerPhone: '+40 700 120 330',
    items: [
      { productId: 'burrito-pollo', name: 'Burrito Pollo', quantity: 1, price: 30 },
      { productId: 'taco-carnitas', name: 'Taco Carnitas', quantity: 2, price: 18 },
    ],
    totalPrice: 66,
    status: 'delivered',
    timestamp: daysAgo(2),
    createdAt: daysAgo(2),
  },
  {
    id: '6',
    orderId: 'ORD-006',
    customerName: 'Elena Stancu',
    customerAddress: 'Şos. Mihai Bravu 230, București 030301',
    customerPhone: '+40 766 555 889',
    items: [
      { productId: 'nachos-supreme', name: 'Nachos Supreme', quantity: 1, price: 28 },
      { productId: 'taco-vegetariano', name: 'Taco Vegetariano', quantity: 2, price: 16 },
    ],
    totalPrice: 60,
    status: 'cancelled',
    timestamp: daysAgo(3),
    createdAt: daysAgo(3),
    notes: 'Clientul a anulat',
  },
  {
    id: '7',
    orderId: 'ORD-007',
    customerName: 'Cristian Georgescu',
    customerAddress: 'Str. Dacia 140, București 020057',
    customerPhone: '+40 711 444 777',
    items: [
      { productId: 'taco-alpastor', name: 'Taco Al Pastor', quantity: 4, price: 18 },
    ],
    totalPrice: 72,
    status: 'delivered',
    timestamp: daysAgo(4),
    createdAt: daysAgo(4),
    estimatedDeliveryTime: daysAgo(4),
  },
  {
    id: '8',
    orderId: 'ORD-008',
    customerName: 'Bianca Rusu',
    customerAddress: 'Str. Doamnei 15, București 030052',
    customerPhone: '+40 722 333 444',
    items: [
      { productId: 'burrito-carne-asada', name: 'Burrito Carne Asada', quantity: 1, price: 36 },
      { productId: 'churros', name: 'Churros', quantity: 2, price: 14 },
    ],
    totalPrice: 64,
    status: 'ready',
    timestamp: daysAgo(1),
    createdAt: daysAgo(1),
  },
  {
    id: '9',
    orderId: 'ORD-009',
    customerName: 'Mihai Costache',
    customerAddress: 'Str. Luterană 3, București 010162',
    customerPhone: '+40 720 111 999',
    items: [
      { productId: 'taco-camaron', name: 'Taco Camarón', quantity: 3, price: 22 },
    ],
    totalPrice: 66,
    status: 'preparing',
    timestamp: daysAgo(2),
    createdAt: daysAgo(2),
  },
  {
    id: '10',
    orderId: 'ORD-010',
    customerName: 'Alexandra Matei',
    customerAddress: 'Str. Polonă 25, București 010502',
    customerPhone: '+40 723 000 555',
    items: [
      { productId: 'quesadilla-pollo', name: 'Quesadilla de Pollo', quantity: 2, price: 26 },
      { productId: 'agua-limon', name: 'Agua de Limón', quantity: 1, price: 10 },
    ],
    totalPrice: 62,
    status: 'delivered',
    timestamp: daysAgo(5),
    createdAt: daysAgo(5),
    notes: 'Fără ardei iute',
  },
  {
    id: '11',
    orderId: 'ORD-011',
    customerName: 'Cătălin Ene',
    customerAddress: 'Bd. Dacia 85, București 020051',
    customerPhone: '+40 741 123 789',
    items: [
      { productId: 'taco-chorizo', name: 'Taco Chorizo', quantity: 2, price: 20 },
      { productId: 'agua-horchata', name: 'Agua de Horchata', quantity: 1, price: 12 },
      { productId: 'churros', name: 'Churros', quantity: 1, price: 14 },
    ],
    totalPrice: 66,
    status: 'pending',
    timestamp: daysAgo(0),
    createdAt: daysAgo(0),
  },
  {
    id: '12',
    orderId: 'ORD-012',
    customerName: 'Anca Tudor',
    customerAddress: 'Calea Dorobanți 34, București 010573',
    customerPhone: '+40 731 456 000',
    items: [
      { productId: 'burrito-vegetariano', name: 'Burrito Vegetariano', quantity: 1, price: 28 },
      { productId: 'taco-pescado', name: 'Taco de Pescado', quantity: 2, price: 22 },
    ],
    totalPrice: 72,
    status: 'delivered',
    timestamp: daysAgo(1),
    createdAt: daysAgo(1),
  },
  {
    id: '13',
    orderId: 'ORD-013',
    customerName: 'Sorin Lupu',
    customerAddress: 'Str. Batiștei 23, București 020932',
    customerPhone: '+40 760 321 222',
    items: [
      { productId: 'taco-alpastor', name: 'Taco Al Pastor', quantity: 5, price: 18 },
    ],
    totalPrice: 90,
    status: 'cancelled',
    timestamp: daysAgo(6),
    createdAt: daysAgo(6),
  },
  {
    id: '14',
    orderId: 'ORD-014',
    customerName: 'Irina Pavel',
    customerAddress: 'Str. Paris 4, București 011813',
    customerPhone: '+40 712 888 000',
    items: [
      { productId: 'taco-carnitas', name: 'Taco Carnitas', quantity: 2, price: 18 },
      { productId: 'burrito-pollo', name: 'Burrito Pollo', quantity: 1, price: 30 },
    ],
    totalPrice: 66,
    status: 'ready',
    timestamp: daysAgo(2),
    createdAt: daysAgo(2),
  },
  {
    id: '15',
    orderId: 'ORD-015',
    customerName: 'Gabriel Neagu',
    customerAddress: 'Şos. Kiseleff 5, București 011342',
    customerPhone: '+40 750 777 333',
    items: [
      { productId: 'quesadilla-queso', name: 'Quesadilla de Queso', quantity: 1, price: 24 },
      { productId: 'agua-jamaica', name: 'Agua de Jamaica', quantity: 2, price: 10 },
    ],
    totalPrice: 44,
    status: 'delivered',
    timestamp: daysAgo(3),
    createdAt: daysAgo(3),
  },
  {
    id: '16',
    orderId: 'ORD-016',
    customerName: 'Teodora Păun',
    customerAddress: 'Str. Dionisie Lupu 9, București 030167',
    customerPhone: '+40 765 100 200',
    items: [
      { productId: 'taco-vegetariano', name: 'Taco Vegetariano', quantity: 3, price: 16 },
    ],
    totalPrice: 48,
    status: 'preparing',
    timestamp: daysAgo(1),
    createdAt: daysAgo(1),
  },
  {
    id: '17',
    orderId: 'ORD-017',
    customerName: 'Marius Grigore',
    customerAddress: 'Str. Italia 2, București 020976',
    customerPhone: '+40 744 666 111',
    items: [
      { productId: 'burrito-carne-asada', name: 'Burrito Carne Asada', quantity: 2, price: 36 },
    ],
    totalPrice: 72,
    status: 'delivered',
    timestamp: daysAgo(6),
    createdAt: daysAgo(6),
    notes: 'Primire la recepție',
  },
  {
    id: '18',
    orderId: 'ORD-018',
    customerName: 'Raluca Dobre',
    customerAddress: 'Str. Brezoianu 25, București 010131',
    customerPhone: '+40 721 333 222',
    items: [
      { productId: 'taco-pescado', name: 'Taco de Pescado', quantity: 2, price: 22 },
      { productId: 'agua-limon', name: 'Agua de Limón', quantity: 1, price: 10 },
    ],
    totalPrice: 54,
    status: 'pending',
    timestamp: daysAgo(0),
    createdAt: daysAgo(0),
  },
  {
    id: '19',
    orderId: 'ORD-019',
    customerName: 'Laurentiu Petrescu',
    customerAddress: 'Str. Washington 8, București 011794',
    customerPhone: '+40 739 123 654',
    items: [
      { productId: 'nachos-supreme', name: 'Nachos Supreme', quantity: 1, price: 28 },
      { productId: 'churros', name: 'Churros', quantity: 1, price: 14 },
    ],
    totalPrice: 42,
    status: 'ready',
    timestamp: daysAgo(1),
    createdAt: daysAgo(1),
  },
  {
    id: '20',
    orderId: 'ORD-020',
    customerName: 'Oana Dima',
    customerAddress: 'Str. Paris 15, București 011813',
    customerPhone: '+40 700 333 888',
    items: [
      { productId: 'taco-barbacoa', name: 'Taco Barbacoa', quantity: 2, price: 20 },
      { productId: 'agua-horchata', name: 'Agua de Horchata', quantity: 1, price: 12 },
    ],
    totalPrice: 52,
    status: 'delivered',
    timestamp: daysAgo(2),
    createdAt: daysAgo(2),
  },
];

export const mockOrders: Order[] = baseOrders.map((o) => ({
  ...o,
  statusHistory: o.statusHistory ?? buildHistory(o.status, o.createdAt, o.estimatedDeliveryTime),
}));

export default mockOrders;
