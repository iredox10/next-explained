'use client';

import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

const PageWrapper = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  // Paths that have a full-width hero and don't need top padding
  const noPaddingPaths = ['/', '/explained/', '/series/'];

  // Check if the current path starts with any of the noPaddingPaths
  const needsPadding = !noPaddingPaths.some(path => pathname.startsWith(path) && pathname.length > path.length) && !noPaddingPaths.includes(pathname);


  return (
    // <div className={needsPadding ? 'pt-24' : ''}>
    <div className={'md:p-25 p-10 '}>
      {children}
    </div>
  );
};

export default PageWrapper;
