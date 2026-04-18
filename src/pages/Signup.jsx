import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';

const Signup = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="flex-1 flex flex-col h-full bg-white font-inter"
    >
      <div className="flex-1 overflow-y-auto scrollbar-hide p-5">
        <div className="mb-8 pt-4">
          <h1 className="text-2xl font-bold text-[#1D2226] mb-2 leading-tight">
            Create your <br /> PopX account
          </h1>
        </div>
        
        <div className="flex-1">
          <InputField label="Full Name" placeholder="Marry Doe" required />
          <InputField label="Phone number" placeholder="Marry Doe" required />
          <InputField label="Email address" placeholder="Marry Doe" required />
          <InputField label="Password" type="password" placeholder="Marry Doe" required />
          <InputField label="Company name" placeholder="Marry Doe" />
          
          <div className="space-y-3 mb-10 pt-2">
            <p className="text-sm font-semibold text-[#1D2226]">
              Are you an Agency?<span className="text-error ml-0.5">*</span>
            </p>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input 
                    type="radio" 
                    name="agency" 
                    value="yes" 
                    className="peer appearance-none w-5 h-5 border-[1.5px] border-[#D5D5D5] rounded-full checked:border-primary transition-all cursor-pointer" 
                    defaultChecked 
                  />
                  <div className="absolute w-3 h-3 bg-primary rounded-full scale-0 peer-checked:scale-100 transition-transform" />
                </div>
                <span className="text-sm text-[#1D2226]">Yes</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input 
                    type="radio" 
                    name="agency" 
                    value="no" 
                    className="peer appearance-none w-5 h-5 border-[1.5px] border-[#D5D5D5] rounded-full checked:border-primary transition-all cursor-pointer" 
                  />
                  <div className="absolute w-3 h-3 bg-primary rounded-full scale-0 peer-checked:scale-100 transition-transform" />
                </div>
                <span className="text-sm text-[#1D2226]">No</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 pt-4 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)] bg-white">
        <PrimaryButton 
          label="Create Account" 
          onClick={() => navigate('/profile')}
        />
      </div>
    </motion.div>
  );
};

export default Signup;
