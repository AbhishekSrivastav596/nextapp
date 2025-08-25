"use client";
import React from "react";

interface VideoSectionProps {
  poster: string;
  videoSrc: string;
}

const VideoSection: React.FC<VideoSectionProps> = ({ poster, videoSrc }) => (
  <div className="w-full">
    <video
      width="100%"
      className="rounded-l-full"
      autoPlay
      loop
      muted
      preload="metadata"
      poster={poster}
    >
      <source src={videoSrc} type="video/webm" />
    </video>
  </div>
);

export default VideoSection;
