import { AppGuard } from '@/guards/app-guard';

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppGuard>{children}</AppGuard>;
}
