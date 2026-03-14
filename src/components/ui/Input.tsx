'use client';

import React, { InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, id, ...props }, ref) => {
    const inputId = id || React.useId();
    
    return (
      <div className={`${styles.wrapper} ${className}`}>
        <input
          id={inputId}
          ref={ref}
          className={`${styles.input} ${error ? styles.hasError : ''}`}
          placeholder=" "
          {...props}
        />
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
        {error && <span className={styles.errorText}>{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
