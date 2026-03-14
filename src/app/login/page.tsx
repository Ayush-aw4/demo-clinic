'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { GoogleLoginButton } from '@/components/auth/GoogleLoginButton';
import { PhoneLoginForm } from '@/components/auth/PhoneLoginForm';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/ui/Toast';
import styles from './page.module.css';

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [authMethod, setAuthMethod] = useState<'google' | 'phone'>('phone');
  const { login, isLoading } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const handleLoginSuccess = async (method: string, data: string) => {
    try {
      await login({
        id: Math.random().toString(36).substr(2, 9),
        name: isSignUp ? 'New Patient' : 'Returning Patient',
        [method === 'phone' ? 'phone' : 'email']: data,
      });
      showToast(isSignUp ? 'Account created successfully!' : 'Welcome back!', 'success');
      router.push('/booking');
    } catch (e) {
      showToast('Authentication failed. Please try again.', 'error');
    }
  };

  return (
    <div className={styles.container}>
      {/* Decorative background blobs */}
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      
      <Card animateFloat className={styles.loginCard}>
        <div className={styles.header}>
          <h1>{isSignUp ? 'Create Account' : 'Welcome to Lumina'}</h1>
          <p>{isSignUp ? 'Join us for weightless dental care.' : 'Log in to manage your appointments.'}</p>
        </div>

        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${authMethod === 'phone' ? styles.activeTab : ''}`}
            onClick={() => setAuthMethod('phone')}
          >
            Mobile OTP
          </button>
          <button 
            className={`${styles.tab} ${authMethod === 'google' ? styles.activeTab : ''}`}
            onClick={() => setAuthMethod('google')}
          >
            Google
          </button>
        </div>

        <div className={styles.authContainer}>
          {authMethod === 'phone' ? (
            <PhoneLoginForm 
              onLogin={(phone) => handleLoginSuccess('phone', phone)} 
              isLoading={isLoading} 
            />
          ) : (
            <GoogleLoginButton 
              onLogin={() => handleLoginSuccess('google', 'user@gmail.com')} 
              isLoading={isLoading} 
            />
          )}
        </div>

        <div className={styles.toggleFooter}>
          <p>
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            <button 
              className={styles.toggleBtn} 
              onClick={() => setIsSignUp(!isSignUp)}
            >
              {isSignUp ? 'Log In' : 'Sign Up'}
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
}
