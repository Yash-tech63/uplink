'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Sets the accent colour (--a): green for IT Services, blue for Software & Automation.
export default function AccentTheme() {
    const path = usePathname();
    useEffect(() => {
        document.documentElement.style.setProperty('--a', path.startsWith('/software') ? '#7b93ff' : '#52d4bd');
    }, [path]);
    return null;
}