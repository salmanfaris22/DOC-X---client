import React from 'react';

const SectionTitle = ({ title, subtitle, center = false, className = '' }) => {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      <h2 className="text-4xl font-bold text-gray-800 mb-4">{title}</h2>
      {subtitle && <p className="text-xl text-gray-600">{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;