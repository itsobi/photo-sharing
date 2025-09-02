'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="h-full flex justify-center items-center">
      <div className="flex flex-col items-center gap-4 text-center max-w-4xl">
        <h1 className="text-4xl font-semibold">
          Lasting memories, <span className="text-primary">forever</span> and{' '}
          <span className="text-primary">endlessly</span>. Capture what matters
          most with our user-friendly photo-sharing platform.
        </h1>

        <Link href="/auth" className="mt-8">
          <Button>Get Started</Button>
        </Link>
      </div>
    </main>
  );
}
