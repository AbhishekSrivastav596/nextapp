"use client";
import React from "react";

interface HeroButtonProps {
  href: string;
  text: string;
}

const HeroButton: React.FC<HeroButtonProps> = ({ href, text }) => {
  return (
    <a
      className="nc-Button btn-shine flex items-center dark:bg-transparent dark:border dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 justify-center rounded-full text-[8.7px] 1.7sm:text-base font-medium py-[0.5298rem] px-[0.9375rem] 1.7sm:py-3 1.7sm:px-6 bg-[rgb(2,132,199)] hover:bg-[hsl(201,96.30%,32.20%)] text-neutral-50 w-[150px] 1.7sm:w-[15rem] overflow-hidden"
      href={href}
    >
      {text}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-chevron-right ml-2 h-[10px] w-[10px] 1.7sm:h-4 1.7sm:w-4"
      >
        <path d="m9 18 6-6-6-6"></path>
      </svg>
    </a>
  );
};

export default HeroButton;
