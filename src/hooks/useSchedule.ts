import { useState, useEffect } from 'react';
import { TimeSlot } from '../types';
import { generateMockSchedule } from '../utils/mockData';

export const useSchedule = (date: Date, doctorId: string) => {
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    const fetchSchedule = async () => {
      // Simulate network delay for showing shimmer
      await new Promise(resolve => setTimeout(resolve, 800));
      
      if (isMounted) {
        const dateStr = date.toISOString().split('T')[0];
        setSlots(generateMockSchedule(dateStr, doctorId));
        setIsLoading(false);
      }
    };

    fetchSchedule();

    return () => {
      isMounted = false;
    };
  }, [date, doctorId]);

  return { slots, isLoading };
};
