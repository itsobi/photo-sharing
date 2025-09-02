import { BackgroundBeams } from '@/components/ui/background-beams';
import PublicHeader from './_components/public-header';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      <BackgroundBeams className="absolute inset-0" />
      <div className="relative z-10 container mx-auto px-4 h-[calc(100vh-160px)]">
        <PublicHeader />
        {children}
      </div>
    </div>
  );
}
