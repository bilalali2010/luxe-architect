import React, { useRef, useEffect } from 'react';

interface VideoBackgroundProps {
  src: string;
  poster?: string;
  className?: string;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({
  src,
  poster,
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.warn('Autoplay prevented or video play error:', err);
      });
    }
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={`absolute inset-0 object-cover w-full h-full pointer-events-none ${className}`}
      autoPlay
      muted
      playsInline
      loop
      poster={poster}
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};
