'use client';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { wipeTo } from '@/lib/nav';

export default function WipeLink({ href, color = '#d99b16', className, style, children, onClick }) {
  const router = useRouter();
  const path = usePathname();

  return (
    <Link
      href={href}
      className={className}
      style={style}
      onClick={(e) => {
        if (onClick) onClick(e);
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
        e.preventDefault();
        if (path === href) {
          if (window.__lenis) {
            window.__lenis.scrollTo(0, { duration: 0.9 });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        } else {
          wipeTo(router, href, color, e);
        }
      }}
    >
      {children}
    </Link>
  );
}
