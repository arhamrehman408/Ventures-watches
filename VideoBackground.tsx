"use client";

import { useEffect, useRef } from "react";

interface VideoBackgroundProps {
  src: string;
  overlay?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function VideoBackground({ src, overlay, className = "", children }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.playbackRate = 0.75;
      video.play().catch(() => {});
    }
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={src} type="video/mp4" />
      </video>
      {overlay && <div className="absolute inset-0" style={{ background: overlay }} />}
      <div className="video-overlay" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
