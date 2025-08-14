import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  shadow = 'lg', 
  hoverable = false,
  ...props 
}) => {
  const shadows = {
    none: '',
    sm: 'shadow',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    '2xl': 'shadow-2xl'
  };

  return (
    <div 
      className={`bg-white rounded-2xl p-8 ${shadows[shadow]} ${
        hoverable ? 'hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;