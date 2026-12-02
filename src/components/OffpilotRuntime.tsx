'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { initOffpilotRuntime } from '@/lib/offpilot-runtime';

export default function OffpilotRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    return initOffpilotRuntime();
  }, [pathname]);

  return null;
}
