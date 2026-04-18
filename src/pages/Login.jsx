import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import InputField from '../components/InputField';

const Login = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="flex-1 flex flex-col p-5 bg-[#F9F9F9]/30 h-full font-inter"
    >
      <div className="mb-8 pt-4">
        <h1 className="text-2xl font-bold text-[#1D2226] mb-2 leading-tight">
          Signin to your <br /> PopX account
        </h1>
        <p className="text-[#6B7280] text-base leading-snug max-w-[280px]">
          Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,
        </p>
      </div>
      
      <div className="flex-1">
        <InputField 
          label="Email Address" 
          placeholder="Enter email address" 
        />
        <InputField 
          label="Password" 
          type="password" 
          placeholder="Enter password" 
        />
        
        <button 
          onClick={() => navigate('/profile')}
          className="w-full bg-[#6C63FF] text-white font-semibold py-3.5 rounded-lg active:scale-[0.98] transition-all"
        >
          Login
        </button>
      </div>
    </motion.div>
  );
};

export default Login;
