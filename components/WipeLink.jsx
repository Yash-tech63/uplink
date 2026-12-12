'use client';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { wipeTo } from '@/lib/nav';
export default function WipeLink({ href, color = '#52d4bd', className, style, children }) {
  const router = useRouter(), path = usePathname();
  return (
    <Link href={href} className={className} style={style} onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      path === href ? scrollTo({ top: 0, behavior: 'smooth' }) : wipeTo(router, href, color, e);
    }}>{children}</Link>
  );
}
