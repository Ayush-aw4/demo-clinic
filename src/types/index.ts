export interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  rating: number;
  imageUrl?: string;
}

export interface TimeSlot {
  id: string;
  time: string; // "09:00 AM"
  hour: number; // 9
  isAvailable: boolean;
}

export interface Appointment {
  id: string;
  doctorId: string;
  userId: string;
  date: string; // YYYY-MM-DD
  timeSlotId: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
}
