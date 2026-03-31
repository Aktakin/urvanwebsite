'use client';

import { useState, useRef, useEffect, memo } from 'react';
import { motion } from 'framer-motion';

interface VideoPlayerProps {
  videoUrl?: string;
  title: string;
  /** Extra help when the source fails (e.g. missing file on disk). */
  loadErrorHint?: string;
}

// Small, reliable demo video for placeholders
const FALLBACK_VIDEO =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

export const VideoPlayer = memo(({ videoUrl, title, loadErrorHint }: VideoPlayerProps) => {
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
        <div className="absolute bottom-3 left-2 right-2 sm:top-3 sm:right-3 sm:left-auto sm:bottom-auto z-10 max-w-[calc(100%-1rem)] sm:max-w-md px-2.5 py-1.5 sm:px-3 sm:py-1 rounded-lg sm:rounded-full bg-urvan-500/80 text-white text-[10px] sm:text-xs font-semibold shadow leading-snug">
          <span className="sm:inline">Demo placeholder — upload your video</span>
          <button
            type="button"
            className="ml-2 align-top text-white/80 hover:text-white"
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
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-20 px-4">
          <div className="text-center text-gray-400 max-w-md">
            <p className="text-sm text-white">Couldn&apos;t load this video</p>
            {loadErrorHint ? (
              <p className="text-xs mt-3 text-gray-500 leading-relaxed">{loadErrorHint}</p>
            ) : (
              <p className="text-xs mt-2">Check your connection or try again later.</p>
            )}
          </div>
        </div>
      )}

      <video
        ref={videoRef}
        src={effectiveUrl}
        className={`w-full h-full bg-black ${isPlaceholder ? 'object-cover' : 'object-contain'}`}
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
