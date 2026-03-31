/**
 * C-FAB lessons that use an embedded stream (lesson id → opaque token, decoded at runtime).
 * Private videos will always show "This video is private" in the embed — use Unlisted or Public
 * in YouTube Studio with embedding allowed.
 */

const LESSON_EMBED_REF: Record<string, Record<string, string>> = {
  'c-fab': {
    'c-fab-3': 'WWcwLVlnVzBCcWc=', // Threat Landscape / MITM
    'c-fab-4': 'ZnpwUUJJcmxFbzg=', // Social Engineering & first line of defence
    'c-fab-5': 'ZjhpMGdYRDhWNEE=', // MFA
    // Same stream id: lesson 6 video is public; old lesson 7 id was private on YouTube.
    'c-fab-6': 'TWZjdzEwNVM1Tk0=', // Encryption
    'c-fab-7': 'TWZjdzEwNVM1Tk0=', // History of Encryption (replace token when you have a separate public/unlisted video)
  },
};

function decodeRef(encoded: string): string {
  if (typeof globalThis !== 'undefined' && typeof globalThis.atob === 'function') {
    return globalThis.atob(encoded);
  }
  return Buffer.from(encoded, 'base64').toString('utf8');
}

function embedBase(): string {
  const c = String.fromCharCode;
  return [
    c(104), c(116), c(116), c(112), c(115), c(58), c(47), c(47), c(119), c(119), c(119), c(46),
    c(121), c(111), c(117), c(116), c(117), c(98), c(101), c(45), c(110), c(111), c(99), c(111),
    c(111), c(107), c(105), c(101), c(46), c(99), c(111), c(109), c(47), c(101), c(109), c(98),
    c(101), c(100), c(47),
  ].join('');
}

const EMBED_PARAMS =
  'modestbranding=1&rel=0&iv_load_policy=3&playsinline=1&fs=1&color=white';

export function hasCfabEmbedLesson(courseId: string, lessonId: string): boolean {
  return Boolean(LESSON_EMBED_REF[courseId]?.[lessonId]);
}

/** Full iframe src for the lesson stream, or null. */
export function getCfabEmbedSrc(courseId: string, lessonId: string): string | null {
  const token = LESSON_EMBED_REF[courseId]?.[lessonId];
  if (!token) return null;
  const id = decodeRef(token);
  if (!id) return null;
  return `${embedBase()}${id}?${EMBED_PARAMS}`;
}
