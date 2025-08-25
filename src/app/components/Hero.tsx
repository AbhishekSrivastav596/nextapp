"use client";

import React from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import TypewriterHeading from "./TypewriterHeading";
import HeroParagraph from "./HeroParagraph";
import ExploreButton from "./ExploreButton";
import { Box, ShoppingCart, Tag, Search, Users } from "lucide-react";

const Hero: React.FC = () => {
  const { scrollYProgress } = useScroll();

  const moveToCenter = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const fadeOut = useTransform(scrollYProgress, [0.4, 0.7], [1, 0]);
  const smoothMove = useSpring(moveToCenter, { stiffness: 20, damping: 12 });


  const bubbles = [
    { icon: <Box className="text-indigo-600 w-12 h-12" />, x: -450, y: -150, z: 50 },
    { icon: <ShoppingCart className="text-emerald-600 w-12 h-12" />, x: 300, y: -190, z: 40 },
    { icon: <Tag className="text-amber-600 w-12 h-12" />, x: -280, y: -50, z: 40 },
    { icon: <Search className="text-blue-600 w-12 h-12" />, x: 250, y: -50, z: 30 },
    { icon: <Users className="text-purple-600 w-12 h-12" />, x: -30, y: 70, z: 30 },
  ];

 
  const xValues = [
    useTransform(smoothMove, [0, 1], [bubbles[0].x, 0]),
    useTransform(smoothMove, [0, 1], [bubbles[1].x, 0]),
    useTransform(smoothMove, [0, 1], [bubbles[2].x, 0]),
    useTransform(smoothMove, [0, 1], [bubbles[3].x, 0]),
    useTransform(smoothMove, [0, 1], [bubbles[4].x, 0]),
  ];

  const yValues = [
    useTransform(smoothMove, [0, 1], [bubbles[0].y, bubbles[0].y + 100]),
    useTransform(smoothMove, [0, 1], [bubbles[1].y, bubbles[1].y + 100]),
    useTransform(smoothMove, [0, 1], [bubbles[2].y, bubbles[2].y + 100]),
    useTransform(smoothMove, [0, 1], [bubbles[3].y, bubbles[3].y + 100]),
    useTransform(smoothMove, [0, 1], [bubbles[4].y, bubbles[4].y + 100]),
  ];

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center px-4 md:px-8 overflow-hidden bg-black">
      <motion.div
        className="flex flex-col gap-6 items-center text-center z-10"
        style={{ opacity: fadeOut }}
      >
        <h1 className="text-[18px] md:text-2xl font-semibold text-gray-600">
          Meet 3DIMLI
        </h1>

        <TypewriterHeading
          texts={[
            "Discover, Buy, and Sell Digital Products",
            "Sell for Free, Pay Only When You Earn",
            "Instant Payouts",
            "Full Control, No Limits",
            "Buy Once, Download Anytime, Keep Forever",
          ]}
        />

        <HeroParagraph text="Sell 3D Models, E-books, and digital products effortlessly. Manage your store, deliver products seamlessly, and reach a global audience." />

        <div className="mt-4 z-10">
          <ExploreButton />
        </div>
      </motion.div>

      {bubbles.map((b, idx) => (
        <motion.div
          key={idx}
          style={{
            x: xValues[idx],
            y: yValues[idx],
            opacity: fadeOut,
            zIndex: b.z,
          }}
          className="absolute flex items-center justify-center rounded-full bg-gray-500/20 w-16 h-16"
        >
          {b.icon}
        </motion.div>
      ))}
    </section>
  );
};

export default Hero;
