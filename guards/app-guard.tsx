'use client';

import { useConvexAuth } from 'convex/react';
import { redirect } from 'next/navigation';
import { useEffect } from 'react';

export function AppGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useConvexAuth();

  useEffect(() => {
    if (isAuthenticated) {
      return redirect('/home');
    } else {
      return redirect('/auth');
    }
  }, [isAuthenticated, isLoading]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen min-w-screen h-full">
        {children}
      </div>
    );
  }

  return <>{children}</>;
}
