import React from 'react';
import { motion } from 'framer-motion';
import ProfileAvatar from '../components/ProfileAvatar';
import { userData } from '../data/mockData';

const Profile = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="flex-1 flex flex-col bg-[#F7F8F9] h-full overflow-y-auto scrollbar-hide font-inter"
    >
      <div className="bg-white px-5 py-6 shadow-sm z-10">
        <h2 className="text-xl text-[#1D2226]">Account Settings</h2>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex gap-4 items-center mb-6 pt-2">
          <ProfileAvatar src={userData.avatar} name={userData.name} />
          <div className="flex flex-col">
            <h3 className="font-bold text-[#1D2226] text-base leading-none mb-1">{userData.name}</h3>
            <p className="text-sm text-[#1D2226] opacity-80">{userData.email}</p>
          </div>
        </div>
        
        <div className="text-[#1D2226] text-sm leading-[1.6] opacity-80 mb-8 pt-2">
          {userData.description}
        </div>
        
        <div className="flex-1 border-t border-dashed border-[#D5D5D5] mt-2 mb-10" />
      </div>
    </motion.div>
  );
};

export default Profile;
