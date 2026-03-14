import React from 'react';
import styles from './Card.module.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  animateFloat?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  animateFloat = false,
  ...props 
}) => {
  return (
    <div 
      className={`${styles.card} ${animateFloat ? styles.floatCard : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
