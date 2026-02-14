import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className, ...props }) => {
  const baseClasses = "px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg";
  const variants = {
    primary: "bg-valentine-500 hover:bg-valentine-600 text-white shadow-valentine-200",
    danger: "bg-gray-200 hover:bg-gray-300 text-gray-700 hover:text-gray-900"
  };

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${className || ''}`} 
      {...props} 
    />
  );
};