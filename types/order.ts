export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';

export interface StatusHistoryEntry {
  status: OrderStatus;
  timestamp: string | Date;
  updatedBy?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number; // per item price
  specialInstructions?: string;
}

export interface Order {
  id: string;
  orderId: string; // display ID like 'ORD-001'
  customerName: string;
  customerAddress: string; // street, city, postal code
  customerPhone: string;
  items: OrderItem[];
  totalPrice: number;
  status: OrderStatus;
  timestamp: string | Date; // order placed timestamp
  createdAt: string | Date;
  estimatedDeliveryTime?: string | Date;
  notes?: string;
  statusHistory?: StatusHistoryEntry[];
}

export interface OrderStats {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number; // delivered
  totalRevenue: number; // delivered only
  averageOrderValue: number; // delivered only
}
