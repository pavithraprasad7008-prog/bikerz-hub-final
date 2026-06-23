export type BikeBrand =
  | 'KTM'
  | 'Royal Enfield'
  | 'Yamaha'
  | 'Honda'
  | 'Bajaj'
  | 'TVS'
  | 'Suzuki'
  | 'Kawasaki'
  | 'Ducati'
  | 'BMW Motorrad'
  | 'Harley Davidson'
  | 'Electric EV'
  | 'Scooters & Mopeds';

export interface Bike {
  id: string;
  name: string;
  brand: BikeBrand;
  description: string;
  price?: number; // for used bikes or estimated retail price
  specs: {
    engine: string;
    power: string;
    torque: string;
    weight: string;
  };
  images: string[]; // support gallery slider (at least 1-3 images)
}

export interface Service {
  id: string;
  name: string;
  description: string;
  priceStart: number;
  priceEnd: number;
  isVarying: boolean; // if price varies like Used Bike Sale Marketplace
  icon: string; // Lucide icon name or image
  imageUrl: string; // fallback high quality image representive
}

export type BookingStatus =
  | 'Booked'
  | 'Vehicle Received'
  | 'Inspection'
  | 'Repair Started'
  | 'Quality Check'
  | 'Ready for Pickup'
  | 'Completed'
  | 'Cancelled';

export type DeliveryOption = 'Doorstep' | 'Pickup & Drop' | 'Self Drop';

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Spares' | 'Lubricants' | 'Consumables' | 'Custom Decals' | 'Electricals';
  stock: number;
  price: number;
  lowStockAlert: number;
}

export interface Booking {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  bikeModel: string;
  bikeNumber?: string;
  bookingDate: string;
  bookingTime: string;
  servicesSelected: string[]; // List of Service IDs
  totalEstimatedMin: number;
  totalEstimatedMax: number;
  isVaryingPrice: boolean;
  deliveryOption: DeliveryOption;
  address?: string;
  specialInstructions?: string;
  status: BookingStatus;
  statusUpdates: {
    status: BookingStatus;
    timestamp: string;
    note?: string;
    updatedBy?: string; // e.g. "Mechanic Roy" or "Admin"
  }[];
  createdAt: string;

  // New platform features
  assignedMechanicId?: string;
  assignedMechanicName?: string;
  beforeImages?: string[];
  afterImages?: string[];
  workNotes?: string;
  timeSpentHours?: number;
  partsUsed?: {
    partId: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  invoice?: {
    id: string;
    partsCost: number;
    laborCost: number;
    tax: number;
    total: number;
    issuedAt: string;
    isPaid: boolean;
  };
  review?: {
    rating: number;
    comment: string;
    date: string;
  };
}

export type UserRole = 'customer' | 'admin' | 'mechanic';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  bikesOwned?: { model: string; number?: string }[];
}

export interface ServiceReview {
  id: string;
  customerName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  serviceSelected: string;
}

export interface ChatMessage {
  id: string;
  bookingId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  timestamp: string;
}

export interface AppNotification {
  id: string;
  userId: string; // Target user or "admin" or "mechanic"
  title: string;
  message: string;
  type: 'status' | 'inventory' | 'chat' | 'booking';
  timestamp: string;
  read: boolean;
}
