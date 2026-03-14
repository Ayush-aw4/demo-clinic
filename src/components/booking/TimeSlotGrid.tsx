import React from 'react';
import { TimeSlot } from '@/types';
import styles from './TimeSlotGrid.module.css';

interface TimeSlotGridProps {
  slots: TimeSlot[];
  isLoading: boolean;
  selectedSlotId: string | null;
  onSelectSlot: (slotId: string) => void;
}

export const TimeSlotGrid: React.FC<TimeSlotGridProps> = ({ 
  slots, 
  isLoading, 
  selectedSlotId, 
  onSelectSlot 
}) => {
  if (isLoading) {
    return (
      <div className={styles.grid}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
          <div key={i} className={`${styles.slot} ${styles.shimmer}`}></div>
        ))}
      </div>
    );
  }

  if (slots.length === 0) {
    return <p className={styles.emptyMsg}>No slots available for this day.</p>;
  }

  return (
    <div className={styles.grid}>
      {slots.map(slot => (
        <button
          key={slot.id}
          disabled={!slot.isAvailable}
          className={`
            ${styles.slot} 
            ${!slot.isAvailable ? styles.disabled : ''} 
            ${selectedSlotId === slot.id ? styles.selected : ''}
          `}
          onClick={() => onSelectSlot(slot.id)}
        >
          {slot.time}
        </button>
      ))}
    </div>
  );
};
