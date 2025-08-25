"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import ExploreButton from "./ExploreButton";

const HeroSection: React.FC = () => {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-4 w-full">

        
        <div className="flex gap-6 flex-col items-center md:items-start text-center md:text-left">
          <h2
            className="text-[15px] 1.7sm:text-2xl"
            style={{ transform: "translate(30px, 0px)", opacity: 1 }}
          >
            Meet 3DIMLI
          </h2>

          <h2 className="text-3xl 1.7sm:text-5xl lg:text-5xl xl:text-5xl font-medium">
            {["Your", "All-in-one", "Digital", "Commerce", "Platform"].map((word, idx) => (
              <span
                key={idx}
                className="inline-block mr-2"
                style={{ transform: "translate(30px, 0px)", opacity: 1 }}
              >
                {word}
              </span>
            ))}
          </h2>

          <p className="text-[11.25px] 1.7sm:text-lg text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">
              Sell 3D Models, E-books, and digital products
            </span>{" "}
            effortlessly. Manage your store, deliver products seamlessly, and reach a global audience.
          </p>

          <ExploreButton />
        </div>

        
        <div className="w-full">
          <video
            width="100%"
            className="rounded-l-full"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="https://media.cgvizstudio.com/cg-viz-media/images/3DIMLI%20Images/Meet-3DIMLI/3DIMLI-Creators.avif"
          >
            <source
              src="https://media.cgvizstudio.com/cg-viz-media/images/3DIMLI%20Images/Meet-3DIMLI/3DIMLI-Creators.webm"
              type="video/webm"
            />
          </video>
        </div>

        
        <div className="col-span-1 md:col-span-2 md:mt-16 h-fit flex flex-col items-center w-full perspective">
          <div className="w-full mx-auto overflow-hidden">
            <div className="flex flex-row w-full">

              
              <div className="flex-1 flex flex-col items-center text-center p-1 1sm:p-2 sm:p-9 relative">
                <div className="absolute inset-0 left-0 bg-gradient-to-r from-transparent via-blue-100/30 to-transparent dark:via-blue-900/10 -translate-x-full animate-shimmer"></div>
                <h3 className="text-[18.75px] 1.5sm:text-[30px] 3sm:text-5xl font-medium text-black dark:text-white">
                  Global
                </h3>
                <p className="text-[#FF6B35] dark:text-[#FF8A5B] text-[10px] sm:text-base">
                  For creators worldwide.
                </p>
              </div>

              <div className="flex items-center">
                <div className="w-px bg-neutral-200 dark:bg-neutral-700 h-[60%] my-auto origin-top"></div>
              </div>

        
              <div className="flex-1 flex flex-col items-center text-center p-1 1sm:p-2 sm:p-9 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-100/30 to-transparent dark:via-orange-900/10 -translate-x-full animate-shimmer"></div>
                <h3 className="text-[18.75px] 1.5sm:text-[30px] 3sm:text-5xl font-medium text-black dark:text-white">
                  Earnings
                </h3>
                <p className="text-[#FF6B35] dark:text-[#FF8A5B] text-[10px] sm:text-base">
                  Keep 100% of what you earn.
                </p>
              </div>

              <div className="flex items-center">
                <div className="w-px bg-neutral-200 dark:bg-neutral-700 h-[60%] my-auto origin-top"></div>
              </div>


              <div className="flex-1 flex flex-col items-center text-center p-1 1sm:p-2 sm:p-9 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-100/30 to-transparent dark:via-green-900/10 -translate-x-full animate-shimmer" style={{ animationDelay: "2.2s" }}></div>
                <h3 className="text-[18.75px] 1.5sm:text-[30px] 3sm:text-5xl font-medium text-black dark:text-white">
                  Support
                </h3>
                <p className="text-[#FF6B35] dark:text-[#FF8A5B] text-[10px] sm:text-base">
                  We&apos;ve got your back.
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
