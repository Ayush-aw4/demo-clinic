import React from 'react';
import { getNextDays } from '@/utils/formatTime';
import styles from './CalendarGrid.module.css';

interface CalendarGridProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({ selectedDate, onSelectDate }) => {
  const days = getNextDays(14); // Next 14 days

  const isSameDate = (d1: Date, d2: Date) => {
    return d1.getFullYear() === d2.getFullYear() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getDate() === d2.getDate();
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Select Date</h3>
      <div className={`${styles.scrollWrapper} hide-scrollbar`}>
        {days.map((date, i) => {
          const isSelected = isSameDate(date, selectedDate);
          
          return (
            <button
              key={i}
              className={`${styles.dateCard} ${isSelected ? styles.selected : ''}`}
              onClick={() => onSelectDate(date)}
            >
              <span className={styles.dayName}>
                {new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date)}
              </span>
              <span className={styles.dayNumber}>
                {date.getDate()}
              </span>
              <span className={styles.month}>
                {new Intl.DateTimeFormat('en-US', { month: 'short' }).format(date)}
              </span>
              {isSelected && <div className={styles.indicator} />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
