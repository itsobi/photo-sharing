import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function PublicHeader() {
  return (
    <header className="flex items-center justify-between py-10">
      <Link href="/" className="flex items-center gap-1">
        <Image src="/logo2.png" alt="Logo" width={25} height={25} />
        <span className="font-semibold">ReelLife</span>
      </Link>
      <div className="flex items-center gap-2">
        <Link href="/auth">
          <Button variant="secondary">Log in</Button>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
