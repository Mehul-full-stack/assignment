import React from 'react';

const AppShell = ({ children }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background w-full py-8">
      <div className="w-[390px] h-[844px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden relative flex flex-col border-[8px] border-textPrimary/5">
        {/* Optional: Add a simple status bar mockup */}
        <div className="h-10 w-full flex items-center justify-between px-8 bg-white/10 backdrop-blur-md z-[100]">
          <span className="text-xs font-semibold">9:41</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-4 h-4 rounded-full border border-current opacity-60" />
            <div className="w-4 h-4 rounded-full border border-current opacity-60" />
            <div className="w-4 h-4 rounded-full border border-current opacity-60" />
          </div>
        </div>

        {/* Dynamic Content Container */}
        <div className="flex-1 overflow-y-auto scrollbar-hide flex flex-col">
          {children || (
            <div className="flex-1 flex items-center justify-center text-textSecondary italic">
              App loads here
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppShell;
