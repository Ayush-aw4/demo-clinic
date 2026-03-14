import { Doctor, TimeSlot } from '../types';
import { formatTime } from './formatTime';

export const mockDoctors: Doctor[] = [
  {
    id: 'dr-1',
    name: 'Dr. Sarah Chen',
    specialization: 'Orthodontics & Invisalign',
    rating: 4.9,
    imageUrl: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: 'dr-2',
    name: 'Dr. Marcus Webb',
    specialization: 'Cosmetic Dentistry',
    rating: 4.8,
    imageUrl: 'https://i.pravatar.cc/150?u=marcus'
  }
];

export const generateMockSchedule = (dateStr: string, doctorId: string): TimeSlot[] => {
  // Use dates and dr id to seed randomness so it's consistent for a given day/dr
  const seed = dateStr.charCodeAt(0) + doctorId.charCodeAt(doctorId.length - 1);
  const slots: TimeSlot[] = [];
  
  for (let hour = 9; hour <= 17; hour++) {
    if (hour === 13) continue; // Lunch break
    
    // Pseudo-random availability
    const isAvailable = ((hour * seed) % 7) !== 0; 
    
    slots.push({
      id: `${dateStr}-${hour}`,
      time: formatTime(hour),
      hour,
      isAvailable
    });
  }
  
  return slots;
};
