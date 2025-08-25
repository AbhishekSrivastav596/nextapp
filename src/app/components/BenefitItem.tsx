"use client";
import React from "react";

interface BenefitItemProps {
  title: string;
  description: string;
  gradientClass: string;
  animationDelay?: string;
}

const BenefitItem: React.FC<BenefitItemProps> = ({ title, description, gradientClass, animationDelay }) => {
  return (
    <div className="flex-1 flex flex-col items-center text-center p-1 1sm:p-2 sm:p-9 relative overflow-hidden">
      <div
        className={`absolute inset-0 ${gradientClass} -translate-x-full animate-shimmer`}
        style={{ animationDelay: animationDelay || "0s" }}
      ></div>
      <h3 className="text-[18.75px] 1.5sm:text-[30px] 3sm:text-5xl font-medium text-black dark:text-white">
        {title}
      </h3>
      <p className="text-[#FF6B35] dark:text-[#FF8A5B] text-[10px] sm:text-base">{description}</p>
    </div>
  );
};

export default BenefitItem;
