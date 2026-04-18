import React from 'react';

const InputField = ({ label, placeholder, type = "text", value, onChange, name, required = false }) => {
  return (
    <div className="relative mb-6">
      <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-primary z-10 transition-all">
        {label}{required && <span className="text-error ml-0.5">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border border-[#D5D5D5] rounded-md px-4 py-3 text-sm text-textPrimary placeholder:text-[#BDBDBD] focus:outline-none focus:border-primary transition-colors"
      />
    </div>
  );
};

export default InputField;
