"use client";

import React from "react";

// Define the props
interface HeroParagraphProps {
  text: string;
}

const HeroParagraph: React.FC<HeroParagraphProps> = ({ text }) => {
  return (
    <p className="text-[10px] md:text-lg px-5 md:px-0 font-medium leading-[1.4] text-[#0000008a] dark:text-neutral-400 max-w-3xl mx-auto mb-8 md:mb-16">
      {text}
    </p>
  );
};

export default HeroParagraph;
