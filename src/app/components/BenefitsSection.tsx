"use client";
import React from "react";
import BenefitItem from "./BenefitItem";

const BenefitsSection: React.FC = () => {
  return (
    <div id="benefitsSection" className="col-span-1 md:col-span-2 md:mt-16 h-fit flex flex-col items-center w-full perspective">
      <div className="w-full mx-auto overflow-hidden">
        <div className="flex flex-row w-full">
          <BenefitItem title="Global" description="For creators worldwide." gradientClass="bg-gradient-to-r from-transparent via-blue-100/30 to-transparent dark:via-blue-900/10" />
          <div className="flex items-center">
            <div className="w-px bg-neutral-200 dark:bg-neutral-700 h-[60%] my-auto origin-top"></div>
          </div>
          <BenefitItem title="Earnings" description="Keep 100% of what you earn." gradientClass="bg-gradient-to-r from-transparent via-orange-100/30 to-transparent dark:via-orange-900/10" />
          <div className="flex items-center">
            <div className="w-px bg-neutral-200 dark:bg-neutral-700 h-[60%] my-auto origin-top"></div>
          </div>
          <BenefitItem title="Support" description="We've got your back." gradientClass="bg-gradient-to-r from-transparent via-green-100/30 to-transparent dark:via-green-900/10" animationDelay="2.2s" />
        </div>
      </div>
    </div>
  );
};

export default BenefitsSection;
