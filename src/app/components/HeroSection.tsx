"use client";

import React from "react";
import { ChevronRight } from "lucide-react";

const HeroSection: React.FC = () => {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-4 w-full">
  
        <div className="flex gap-6 flex-col items-center md:items-start text-center md:text-left">
          <h2
            className="text-[15px] 1.7sm:text-2xl"
            id="text1"
            style={{ transform: "translate(30px, 0px)", opacity: 1 }}
          >
            Meet 3DIMLI
          </h2>

          <h2 className="text-3xl 1.7sm:text-5xl lg:text-5xl xl:text-5xl font-medium" id="text2">
            {["Your", "All-in-one", "Digital", "Commerce", "Platform"].map((word, idx) => (
              <span
                key={idx}
                className="inline-block mr-2 text2-word"
                style={{ transform: "translate(30px, 0px)", opacity: 1 }}
              >
                {word}
              </span>
            ))}
          </h2>

          <p
            className="text-[11.25px] 1.7sm:text-lg text-muted-foreground leading-relaxed"
            id="text3"
            style={{ transform: "translate(30px, 20px)", opacity: 1 }}
          >
            <span className="font-semibold text-foreground">
              Sell 3D Models, E-books, and digital products
            </span>{" "}
            effortlessly. Manage your store, deliver products seamlessly, and reach a global audience.
          </p>

          <a
            href="/login"
            id="startSellingBtn"
            className="nc-Button btn-shine flex items-center justify-center rounded-full text-[8.7px] 1.7sm:text-base font-medium py-[0.5298rem] px-[0.9375rem] 1.7sm:py-3 1.7sm:px-6 bg-[rgb(2,132,199)] hover:bg-[hsl(201,96.30%,32.20%)] text-neutral-50 w-[150px] 1.7sm:w-[15rem] overflow-hidden dark:bg-transparent dark:border dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
            style={{ transform: "translate(30px, 20px)", opacity: 1 }}
          >
            Start Selling Now
            <ChevronRight className="ml-2 h-[10px] w-[10px] 1.7sm:h-4 1.7sm:w-4" />
          </a>
        </div>

        <div
          id="theVideo"
          className="w-full"
          style={{ transform: "translate3d(12.8257px, 8.5505px, 0px)", opacity: 1 }}
        >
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

        <div
          id="benefitsSection"
          className="col-span-1 md:col-span-2 md:mt-16 h-fit flex flex-col items-center w-full perspective"
        >
          <div className="w-full mx-auto overflow-hidden">
            <div className="flex flex-row w-full">
            
              <div
                id="benefitItem1"
                className="flex-1 flex flex-col items-center text-center p-1 1sm:p-2 sm:p-9 relative"
                style={{ transform: "translate(0px, 0px)", opacity: 1 }}
              >
                <div className="absolute inset-0 left-0 bg-gradient-to-r from-transparent via-blue-100/30 to-transparent dark:via-blue-900/10 -translate-x-full animate-shimmer"></div>
                <h3
                id="benefitHeading1"
                className="text-[18.75px] 1.5sm:text-[30px] 3sm:text-5xl font-medium text-black dark:text-white"
              >
                Global
              </h3>

              <p
                id="benefitText1"
                className="text-[#FF6B35] dark:text-[#FF8A5B] text-[50px] sm:text-base"
              >
                For creators worldwide.
              </p>

              </div>

              <div className="flex items-center">
                <div
                  id="divider1"
                  className="w-px bg-neutral-200 dark:bg-neutral-700 h-[60%] my-auto origin-top"
                  style={{ transform: "translate(0px, 0px)", opacity: 1 }}
                ></div>
              </div>

              <div
                id="benefitItem2"
                className="flex-1 flex flex-col items-center text-center p-1 1sm:p-2 sm:p-9 relative overflow-hidden"
                style={{ transform: "translate(0px, 0px)", opacity: 1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-100/30 to-transparent dark:via-orange-900/10 -translate-x-full animate-shimmer"></div>
                <h3 id="benefitHeading2" className="text-[18.75px] 1.5sm:text-[30px] 3sm:text-5xl font-medium text-black dark:text-white">
                  Earnings
                </h3>
                <p id="benefitText2" className="text-[#FF6B35] dark:text-[#FF8A5B] text-[10px] sm:text-base">
                  Keep 100% of what you earn.
                </p>
              </div>

              <div className="flex items-center">
                <div
                  id="divider2"
                  className="w-px bg-neutral-200 dark:bg-neutral-700 h-[60%] my-auto origin-top"
                  style={{ transform: "translate(0px, 0px)", opacity: 1 }}
                ></div>
              </div>

              <div
                id="benefitItem3"
                className="flex-1 flex flex-col items-center text-center p-1 1sm:p-2 sm:p-9 relative overflow-hidden"
                style={{ transform: "translate(0px, 0px)", opacity: 1 }}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-green-100/30 to-transparent dark:via-green-900/10 -translate-x-full animate-shimmer"
                  style={{ animationDelay: "2.2s" }}
                ></div>
                <h3 id="benefitHeading3" className="text-[18.75px] 1.5sm:text-[30px] 3sm:text-5xl font-medium text-black dark:text-white">
                  Support
                </h3>
                <p id="benefitText3" className="text-[#FF6B35] dark:text-[#FF8A5B] text-[10px] sm:text-base">
                  We've got your back.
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
