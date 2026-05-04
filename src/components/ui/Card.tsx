import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLElement> {
  children:   React.ReactNode;
  className?: string;
  as?:        keyof React.JSX.IntrinsicElements;
}

export function Card({ children, className = '', as: Tag = 'div', ...rest }: CardProps) {
  const El = Tag as React.ElementType;
  return (
    <El className={`bg-white rounded-card shadow-card ${className}`} {...rest}>
      {children}
    </El>
  );
}
