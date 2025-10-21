'use client';
import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, LogOut, DoorOpen, CalendarDays } from 'lucide-react';
import { AppLogo } from '../icons';

export function AdminLayout({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const navItems = [
    { href: '/admin', label: 'Canchas', icon: LayoutDashboard },
    { href: '/admin/schedules', label: 'Horarios', icon: CalendarDays },
  ];

  return (
    <div className="min-h-screen bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r bg-background sm:flex">
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <Link href="/admin">
            <AppLogo />
          </Link>
        </div>
        <nav className="flex flex-col gap-2 p-4">
          {navItems.map(item => (
            <Button
              key={item.href}
              variant="ghost"
              asChild
              className="justify-start gap-2"
            >
              <Link href={item.href}>
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-2 p-4">
          <Button variant="ghost" className="justify-start gap-2" asChild>
            <Link href="/">
              <DoorOpen className="h-5 w-5" />
              Volver al sitio
            </Link>
          </Button>
          <Button
            variant="destructive"
            onClick={handleLogout}
            className="justify-start gap-2"
          >
            <LogOut className="h-5 w-5" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>
      <main className="sm:pl-60">{children}</main>
    </div>
  );
}
