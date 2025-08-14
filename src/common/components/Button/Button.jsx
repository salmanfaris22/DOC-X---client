import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  icon: Icon, 
  className = '', 
  ...props 
}) => {
  const baseClasses = 'px-6 py-2 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 flex items-center justify-center';
  
  const variants = {
    primary: 'bg-green-600 text-white hover:bg-green-700',
    secondary: 'border-2 border-green-600 text-green-600 hover:bg-green-50',
    outline: 'bg-transparent border-2 border-white text-white hover:bg-white/10',
  };

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon className="w-5 h-5 mr-2" />}
      {children}
    </button>
  );
};

export default Button;