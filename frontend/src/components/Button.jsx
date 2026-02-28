import React from 'react';
import { ShoppingBag } from 'lucide-react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick, 
  type = 'button',
  icon = false,
  fullWidth = false
}) => {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontFamily: 'var(--font-heading)',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all var(--transition-normal)',
    width: fullWidth ? '100%' : 'auto',
  };

  const variants = {
    primary: {
      backgroundColor: 'var(--accent-deep-pink)',
      color: 'var(--white)',
      boxShadow: '0 4px 14px rgba(233, 30, 99, 0.3)',
      borderRadius: 'var(--radius-pill)',
    },
    secondary: {
      backgroundColor: 'var(--primary-pastel-mint)',
      color: 'var(--accent-soft-brown)',
      boxShadow: 'var(--shadow-soft)',
      borderRadius: 'var(--radius-pill)',
    },
    outline: {
      backgroundColor: 'transparent',
      color: 'var(--accent-soft-brown)',
      border: '2px solid var(--primary-blush-pink)',
      borderRadius: 'var(--radius-pill)',
    },
    icon: {
      backgroundColor: 'var(--white)',
      color: 'var(--accent-soft-brown)',
      boxShadow: 'var(--shadow-soft)',
      borderRadius: '50%',
      padding: '10px',
    }
  };

  const sizes = {
    sm: { padding: '8px 16px', fontSize: '0.875rem' },
    md: { padding: '12px 24px', fontSize: '1rem' },
    lg: { padding: '16px 32px', fontSize: '1.125rem' },
    icon: { padding: '12px' }
  };

  const style = {
    ...baseStyle,
    ...variants[variant],
    ...(variant === 'icon' ? sizes['icon'] : sizes[size]),
  };

  return (
    <button 
      type={type}
      className={`ripple hover-scale ${className}`}
      style={style}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
