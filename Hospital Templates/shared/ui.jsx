
import React from 'react';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const variants = {
    primary: 'bg-medical-600 text-white hover:bg-medical-700 shadow-md',
    secondary: 'bg-white text-medical-700 border border-medical-200 hover:bg-medical-50',
    outline: 'border-2 border-medical-600 text-medical-600 hover:bg-medical-600 hover:text-white',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };

  return (
    <button
      className={`px-6 py-2.5 rounded-lg font-semibold transition-all active:scale-95 disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`}>
    {children}
  </div>
);

export const Input = ({ label, error, className = '', ...props }) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
    <input
      className={`px-4 py-2 border rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-medical-500 outline-none transition-all ${
        error ? 'border-red-500' : 'border-gray-200'
      }`}
      {...props}
    />
    {error && <span className="text-xs text-red-500">{error}</span>}
  </div>
);
