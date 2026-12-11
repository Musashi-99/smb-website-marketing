'use client';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { track } from './analytics';
import { Arrow } from './icons';

export function Cta({
  href,
  children,
  variant = 'primary',
  external = false,
  event = 'cta_click',
  arrow = false,
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'link';
  external?: boolean;
  event?: string;
  arrow?: boolean;
}) {
  const props = {
    className: variant === 'link' ? 'textlink' : `btn btn-${variant}`,
    onClick: () => track(event, { href, label: typeof children === 'string' ? children : '' }),
  };
  const body = (
    <>
      {children}
      {(arrow || variant === 'link') && <Arrow />}
    </>
  );
  return external ? (
    <a href={href} {...props}>{body}</a>
  ) : (
    <Link href={href} {...props}>{body}</Link>
  );
}
