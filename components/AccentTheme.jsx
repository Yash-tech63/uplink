'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Keeps consistent gold accent token and sets active division attribute for styling hooks.
export default function AccentTheme() {
  const path = usePathname();
  useEffect(() => {
    document.documentElement.style.setProperty('--a', '#d99b16');
    const div = path.startsWith('/software')
      ? 'software'
      : path.startsWith('/it-services')
        ? 'it'
        : 'home';
    document.documentElement.dataset.division = div;
  }, [path]);
  return null;
}
