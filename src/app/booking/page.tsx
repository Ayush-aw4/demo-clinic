'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarGrid } from '@/components/booking/CalendarGrid';
import { DoctorCard } from '@/components/booking/DoctorCard';
import { TimeSlotGrid } from '@/components/booking/TimeSlotGrid';
import { BookingModal } from '@/components/booking/BookingModal';
import { useSchedule } from '@/hooks/useSchedule';
import { useToast } from '@/components/ui/Toast';
import { mockDoctors } from '@/utils/mockData';
import { Button } from '@/components/ui/Button';
import styles from './page.module.css';

export default function BookingPage() {
  const router = useRouter();
  const { showToast } = useToast();
  
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  });
  
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(mockDoctors[0].id);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  // Fetch mock schedule based on date and doctor
  const { slots, isLoading } = useSchedule(selectedDate, selectedDoctorId);

  const selectedDoctor = mockDoctors.find(d => d.id === selectedDoctorId) || null;
  const selectedSlot = slots.find(s => s.id === selectedSlotId) || null;

  const handleBookClick = () => {
    if (!selectedSlotId) {
      showToast('Please select a time slot first.', 'error');
      return;
    }
    setIsModalOpen(true);
  };

  const handleConfirmBooking = async () => {
    setIsBooking(true);
    // Simulate API call to book appointment
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsBooking(false);
    setIsModalOpen(false);
    
    showToast('Appointment Confirmed! We look forward to seeing you.', 'success');
    
    // Redirect or clear selection after booking
    setTimeout(() => {
      setSelectedSlotId(null);
      router.push('/');
    }, 2000);
  };

  return (
    <div className={styles.container}>
      {/* Decorative Blob */}
      <div className={styles.blob} />
      
      <div className={styles.content}>
        <div className={styles.header}>
          <h1>Book Your Visit</h1>
          <p>Select a date, choose your specialist, and pick a time.</p>
        </div>

        <div className={styles.mainGrid}>
          {/* Left Column: Calendar & Slots */}
          <div className={styles.leftCol}>
            <section className={styles.section}>
              <CalendarGrid 
                selectedDate={selectedDate} 
                onSelectDate={(date) => {
                  setSelectedDate(date);
                  setSelectedSlotId(null); // Reset slot when date changes
                }} 
              />
            </section>

            <section className={styles.section}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 className={styles.sectionTitle}>Available Slots</h3>
                <span className={styles.timezone}>Local Time</span>
              </div>
              
              <TimeSlotGrid 
                slots={slots} 
                isLoading={isLoading} 
                selectedSlotId={selectedSlotId}
                onSelectSlot={setSelectedSlotId}
              />
            </section>
          </div>

          {/* Right Column: Doctors Panel */}
          <div className={styles.rightCol}>
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Select Specialist</h3>
              <div className={styles.doctorsList}>
                {mockDoctors.map(doctor => (
                  <DoctorCard 
                    key={doctor.id}
                    doctor={doctor}
                    isSelected={selectedDoctorId === doctor.id}
                    onSelect={(id) => {
                      setSelectedDoctorId(id);
                      setSelectedSlotId(null); // Reset slot on doctor change
                    }}
                  />
                ))}
              </div>
            </section>
            
            <div className={styles.stickyAction}>
               <Button 
                variant="primary" 
                size="large" 
                style={{ width: '100%', padding: '1.25rem' }}
                onClick={handleBookClick}
                disabled={!selectedSlotId}
              >
                Review Booking Details
              </Button>
            </div>
          </div>
        </div>
      </div>

      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmBooking}
        doctor={selectedDoctor}
        date={selectedDate}
        slot={selectedSlot}
        isLoading={isBooking}
      />
    </div>
  );
}
