import React from 'react';

const VideoBackground = ({ videoSrc, className = '' }) => {
  if (!videoSrc) return null;

  const isGif = videoSrc.toLowerCase().includes('.gif') || videoSrc.includes('data:image/gif');

  return (
    <div className={`fixed inset-0 z-[-1] overflow-hidden ${className}`}>
      {isGif ? (
        <img
          src={videoSrc}
          alt="Background animation"
          className="w-full h-full object-cover"
        />
      ) : (
        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{ pointerEvents: 'none' }}
        />
      )}
      {/* Overlay léger pour améliorer la lisibilité */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[0.5px]"></div>
    </div>
  );
};

export default VideoBackground;
