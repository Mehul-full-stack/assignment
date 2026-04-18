import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="flex-1 flex flex-col justify-end p-5 pb-10 h-full bg-white"
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1D2226] mb-2 font-inter">Welcome to PopX</h1>
        <p className="text-[#6B7280] text-base leading-snug max-w-[280px] font-inter">
          Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,
        </p>
      </div>
      <div className="space-y-3">
        <PrimaryButton 
          label="Create Account" 
          onClick={() => navigate('/signup')} 
        />
        <SecondaryButton 
          label="Already Registered? Login" 
          onClick={() => navigate('/login')} 
        />
      </div>
    </motion.div>
  );
};

export default Landing;
