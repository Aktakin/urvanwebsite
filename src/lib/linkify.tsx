import React from 'react';

/**
 * Matches full URLs (http/https) and bare lab domains so they can be made clickable.
 * Bare domains are linked to their HTTP version for lab context.
 */
const URL_OR_DOMAIN_REGEX = /(https?:\/\/[^\s<>"\']+|\bneverssl\.com(?:\/[^\s<>"\']*)?|\bhttpbin\.org(?:\/[^\s<>"\']*)?)/gi;

function cleanHref(url: string): string {
  const trimmed = url.replace(/[.,;:)\]>]+$/, '');
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/neverssl\.com/i.test(trimmed)) return `http://${trimmed.replace(/^https?:\/\//i, '')}`;
  if (/httpbin\.org/i.test(trimmed)) return `http://${trimmed.replace(/^https?:\/\//i, '')}`;
  return trimmed;
}

function isUrlOrDomain(part: string): boolean {
  return /^https?:\/\//i.test(part) || /neverssl\.com/i.test(part) || /httpbin\.org/i.test(part);
}

/**
 * Turns a string into React nodes with URLs and lab domains (neverssl.com, httpbin.org) as clickable links.
 */
export function linkify(text: string): React.ReactNode {
  const parts = text.split(URL_OR_DOMAIN_REGEX).filter(Boolean);
  return parts.map((part, i) => {
    if (isUrlOrDomain(part)) {
      const href = cleanHref(part);
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 underline hover:text-blue-900"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}
