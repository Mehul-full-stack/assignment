import React from 'react';
import { Camera } from 'lucide-react';

const ProfileAvatar = ({ src, name }) => {
  return (
    <div className="relative inline-block">
      <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-100 shadow-sm">
        <img
          src={src}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute bottom-0 right-0 bg-primary p-1 rounded-full border-2 border-white shadow-sm">
        <Camera className="w-3 h-3 text-white" />
      </div>
    </div>
  );
};

export default ProfileAvatar;
