'use client';

import { memo, useState } from 'react';
import { motion } from 'framer-motion';

interface LockedStreamPlayerProps {
  src: string;
  title: string;
}

export const LockedStreamPlayer = memo(({ src, title }: LockedStreamPlayerProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative aspect-video bg-black rounded-2xl overflow-hidden border border-white/10"
    >
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0f] z-[1]">
          <div className="w-14 h-14 border-4 border-urvan-500/25 border-t-urvan-500 rounded-full animate-spin" />
        </div>
      )}

      <iframe
        title={title}
        src={src}
        className="absolute inset-0 w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => setLoaded(true)}
      />
    </motion.div>
  );
});

LockedStreamPlayer.displayName = 'LockedStreamPlayer';
