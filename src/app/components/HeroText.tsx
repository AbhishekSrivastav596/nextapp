"use client";
import React from "react";

interface HeroTextProps {
  title: string;
  subtitleWords: string[];
  description: string;
}

const HeroText: React.FC<HeroTextProps> = ({ title, subtitleWords, description }) => {
  return (
    <div className="flex gap-6 flex-col items-center md:items-start text-center md:text-left">
      <h2 className="text-[15px] 1.7sm:text-2xl">{title}</h2>
      <h2 className="text-3xl 1.7sm:text-5xl lg:text-5xl xl:text-5xl font-medium">
        {subtitleWords.map((word, idx) => (
          <span key={idx} className="inline-block mr-2 text2-word">{word}</span>
        ))}
      </h2>
      <p className="text-[11.25px] 1.7sm:text-lg text-muted-foreground leading-relaxed">
        <span className="font-semibold text-foreground">{description}</span>
      </p>
    </div>
  );
};

export default HeroText;
