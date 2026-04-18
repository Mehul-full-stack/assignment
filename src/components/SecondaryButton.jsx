import React from 'react';

const SecondaryButton = ({ label, onClick, className = "", type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full bg-[#CBC9FF] text-[#1D2226] font-semibold py-3.5 rounded-lg active:scale-[0.98] transition-all hover:bg-opacity-90 ${className}`}
    >
      {label}
    </button>
  );
};

export default SecondaryButton;
