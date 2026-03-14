import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Doctor, TimeSlot } from '@/types';
import { formatDate } from '@/utils/formatTime';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  doctor: Doctor | null;
  date: Date | null;
  slot: TimeSlot | null;
  isLoading?: boolean;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen, onClose, onConfirm, doctor, date, slot, isLoading
}) => {
  if (!doctor || !date || !slot) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Appointment">
      <div style={{ marginBottom: '2rem' }}>
        <p style={{ color: 'var(--grey)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          You are about to book a consultation. Please review the details below before confirming.
        </p>

        <div style={{ 
          background: 'rgba(255,255,255,0.5)', 
          padding: '1.5rem', 
          borderRadius: '16px',
          border: '1px solid var(--glass-border)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--grey)' }}>Doctor</span>
            <strong style={{ color: 'var(--ocean-dark)' }}>{doctor.name}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--grey)' }}>Date</span>
            <strong style={{ color: 'var(--ocean-dark)' }}>{formatDate(date)}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--grey)' }}>Time</span>
            <strong style={{ color: 'var(--mint-dark)' }}>{slot.time}</strong>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
        <Button variant="ghost" onClick={onClose} disabled={isLoading}>Cancel</Button>
        <Button variant="primary" onClick={onConfirm} isLoading={isLoading}>Confirm Booking</Button>
      </div>
    </Modal>
  );
};
