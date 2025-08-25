"use client";

import React, { ReactNode } from "react";

interface BubbleProps {
  icon: ReactNode;
  title: string;
  description: string;
  position: string;
  zIndex: string;
}

const Bubble: React.FC<BubbleProps> = ({ icon, title, description, position, zIndex }) => {
  return (
    <div
      className="bubble-item-wrapper absolute top-1/2 left-1/2 will-change-transform"
      style={{ transform: position, zIndex: parseInt(zIndex) }}
    >
      <div
        className="bubble-item relative rounded-full backdrop-blur-lg 
        bg-white/70 dark:bg-white/10 shadow-md p-2 md:p-3.5 
        flex items-center justify-center cursor-grab border 
        border-white/40 dark:border-white/10"
      >
        <div className="w-4 h-4 md:w-10 md:h-10 flex items-center justify-center">
          {icon}
        </div>
      </div>


      <div
        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out"
        style={{ zIndex: 9999 }}
      >
        <div className="rounded-lg bg-white/95 border border-dashed border-indigo-400 dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-600 w-48 shadow-xl">
          <div className="flex flex-col space-y-1.5 p-4">
            <h3 className="text-xs md:text-sm font-medium flex items-center gap-2">
              {icon} {title}
            </h3>
            <p className="text-xs leading-relaxed text-[#0000008a] dark:text-neutral-400">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bubble;

