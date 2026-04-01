import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  padding = 'md',
  style,
}) => {
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={`
        bg-white rounded-2xl shadow-lg border border-secondary-100
        ${hover ? 'transition-all duration-200 hover:shadow-xl hover:border-secondary-200' : ''}
        ${paddingStyles[padding]}
        ${className}
      `}
      style={style}
    >
      {children}
    </div>
  );
};

export default Card;
