'use client';

import { useState, useRef, useEffect, memo } from 'react';
import { motion } from 'framer-motion';

interface VideoPlayerProps {
  videoUrl?: string;
  title: string;
}

// Small, reliable demo video for placeholders
const FALLBACK_VIDEO =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

export const VideoPlayer = memo(({ videoUrl, title }: VideoPlayerProps) => {
  const [isMuted, setIsMuted] = useState(false);
  const [showBadge, setShowBadge] = useState(!videoUrl);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const effectiveUrl = videoUrl || FALLBACK_VIDEO;
  const isPlaceholder = !videoUrl;

  useEffect(() => {
    // Reset loading state when video URL changes
    setIsLoading(true);
    setHasError(false);
  }, [videoUrl]);

  const handleLoadedData = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative aspect-video bg-black rounded-2xl overflow-hidden"
    >
      {/* Badge if using fallback */}
      {isPlaceholder && showBadge && (
        <div className="absolute top-3 right-3 z-10 px-3 py-1 rounded-full bg-urvan-500/70 text-white text-xs font-semibold shadow">
          Demo video placeholder (upload your own)
          <button
            className="ml-2 text-white/70 hover:text-white"
            onClick={() => setShowBadge(false)}
            aria-label="Dismiss placeholder notice"
          >
            ×
          </button>
        </div>
      )}

      {/* Loading skeleton */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="w-16 h-16 border-4 border-urvan-500/30 border-t-urvan-500 rounded-full animate-spin" />
        </div>
      )}

      {/* Error state */}
      {hasError && !isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="text-center text-gray-400">
            <p className="text-sm">Failed to load video</p>
            <p className="text-xs mt-2">Please try again later</p>
          </div>
        </div>
      )}

      <video
        ref={videoRef}
        src={effectiveUrl}
        className="w-full h-full object-cover"
        muted={isMuted}
        controls
        loading="lazy"
        preload="metadata"
        onLoadedData={handleLoadedData}
        onError={handleError}
        playsInline
      />
    </motion.div>
  );
});

VideoPlayer.displayName = 'VideoPlayer';
