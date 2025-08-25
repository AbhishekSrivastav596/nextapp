"use client";

import React from "react";

const HeroParagraph: React.FC = () => {
  return (
    <p className="text-[10px] md:text-lg px-5 md:px-0 font-medium leading-[1.4] text-[#0000008a] dark:text-neutral-400 max-w-3xl mx-auto mb-8 md:mb-16">
      Your one-stop digital platform for 3D models and digital creations.
      <br className="hidden md:block" />
      Join our community of creators and collectors today.
    </p>
  );
};

export default HeroParagraph;
