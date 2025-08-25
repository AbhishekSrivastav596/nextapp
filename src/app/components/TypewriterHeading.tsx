"use client";

import React, { useEffect, useState } from "react";

interface TypewriterHeadingProps {
  texts: string[];
  typingSpeed?: number; 
  deletingSpeed?: number; 
  delayBetweenTexts?: number; 
}

const TypewriterHeading: React.FC<TypewriterHeadingProps> = ({
  texts,
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetweenTexts = 1500,
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (!isDeleting && charIndex < texts[currentTextIndex].length) {
      
      timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + texts[currentTextIndex][charIndex]);
        setCharIndex((prev) => prev + 1);
      }, typingSpeed);
    } else if (!isDeleting && charIndex === texts[currentTextIndex].length) {
      
      timeout = setTimeout(() => setIsDeleting(true), delayBetweenTexts);
    } else if (isDeleting && charIndex > 0) {
      
      timeout = setTimeout(() => {
        setDisplayedText((prev) => prev.slice(0, -1));
        setCharIndex((prev) => prev - 1);
      }, deletingSpeed);
    } else if (isDeleting && charIndex === 0) {
      
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, currentTextIndex, texts, typingSpeed, deletingSpeed, delayBetweenTexts]);

  return (
    <div className="flex items-center justify-center h-screen w-full bg-black text-center">
      <h1 className="text-3xl md:text-5xl font-bold text-white max-w-3xl leading-snug break-words">
        {displayedText}
        <span className="animate-pulse">|</span>
      </h1>
    </div>
  );
};

export default TypewriterHeading;
