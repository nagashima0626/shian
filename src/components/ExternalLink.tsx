import type { ReactNode } from 'react';
import { sanitizeExternalUrl } from '../utils/content';

interface ExternalLinkProps {
  href: string | undefined;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function ExternalLink({ href, className, children, ariaLabel }: ExternalLinkProps) {
  const safeUrl = sanitizeExternalUrl(href);
  if (!safeUrl) return null;

  return (
    <a
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
