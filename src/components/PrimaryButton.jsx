import React from 'react';

const PrimaryButton = ({ label, onClick, className = "", type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full bg-primary text-white font-semibold py-3.5 rounded-lg active:scale-[0.98] transition-all shadow-md hover:bg-opacity-90 ${className}`}
    >
      {label}
    </button>
  );
};

export default PrimaryButton;
