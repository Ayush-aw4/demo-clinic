'use client';

import React, { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'glass';
  size?: 'small' | 'medium' | 'large';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'medium', isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${styles.btn} ${styles[variant]} ${styles[size]} ${className}`}
        {...props}
      >
        {isLoading ? (
          <span className={styles.spinner}></span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
