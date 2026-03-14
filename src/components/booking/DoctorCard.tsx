import React from 'react';
import { Doctor } from '@/types';
import { Card } from '../ui/Card';
import styles from './DoctorCard.module.css';

interface DoctorCardProps {
  doctor: Doctor;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, isSelected, onSelect }) => {
  return (
    <Card 
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      onClick={() => onSelect(doctor.id)}
    >
      <div className={styles.avatar}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={doctor.imageUrl} alt={doctor.name} />
      </div>
      <div className={styles.info}>
        <h4 className={styles.name}>{doctor.name}</h4>
        <p className={styles.specialization}>{doctor.specialization}</p>
        <div className={styles.rating}>
          <span className={styles.star}>★</span>
          {doctor.rating.toFixed(1)}
        </div>
      </div>
    </Card>
  );
};
