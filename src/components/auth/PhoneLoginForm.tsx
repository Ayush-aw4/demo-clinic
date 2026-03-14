import React, { useState } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

interface PhoneLoginFormProps {
  onLogin: (phone: string) => void;
  isLoading?: boolean;
}

export const PhoneLoginForm: React.FC<PhoneLoginFormProps> = ({ onLogin, isLoading }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }
    setError('');
    // Simulate OTP sending
    setStep(2);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setError('OTP must be 6 digits');
      return;
    }
    setError('');
    onLogin(phone);
  };

  if (step === 1) {
    return (
      <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Input 
          type="tel" 
          label="Mobile Number" 
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={error}
          placeholder=" "
        />
        <Button type="submit" variant="primary">Send OTP</Button>
      </form>
    );
  }

  return (
    <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Input 
        type="text" 
        label="Enter 6-digit OTP" 
        value={otp}
        maxLength={6}
        onChange={(e) => setOtp(e.target.value)}
        error={error}
        placeholder=" "
      />
      <Button type="submit" variant="primary" isLoading={isLoading}>Verify & Login</Button>
      <Button 
        type="button" 
        variant="ghost" 
        onClick={() => setStep(1)} 
        disabled={isLoading}
        style={{ marginTop: '0.5rem' }}
      >
        Change Number
      </Button>
    </form>
  );
};
