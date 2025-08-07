'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, ReactNode } from 'react';

// This layout is for the fullscreen editor. It only handles auth.
export default function EditorLayout({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If the user data is loaded and it's null, redirect to login.
    if (user === null) {
      router.push('/login');
    }
  }, [user, router]);

  // Render nothing but the children, or a loading state.
  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading Editor...</p>
      </div>
    );
  }

  return <>{children}</>;
}
