"use client";

import React from "react";
import Link from "next/link";

const ExploreButton: React.FC = () => {
  return (
    <Link
      href="/search?page=1"
      className="nc-Button relative h-auto inline-flex items-center justify-center rounded-full
        text-[10px] z-[1000] md:text-base font-medium py-2 px-4 md:py-3.5 md:px-6
        bg-sky-600 hover:bg-sky-700 text-neutral-50 dark:bg-transparent dark:border
        dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800
        w-[156px] md:w-[15rem] overflow-hidden"
      style={{
        overflow: "hidden",
      }}
    >
      Explore all products

      <span
        style={{
          position: "absolute",
          top: 0,
          left: "-50%",
          width: "30%",
          height: "100%",
          background:
            "linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%)",
          transform: "rotate(20deg)",
          animation: "shine 3s infinite ease-in-out",
        }}
      ></span>

      <style jsx>{`
        @keyframes shine {
          0% {
            transform: translateX(-100%) rotate(20deg);
          }
          100% {
            transform: translateX(200%) rotate(20deg);
          }
        }
      `}</style>
    </Link>
  );
};

export default ExploreButton;
