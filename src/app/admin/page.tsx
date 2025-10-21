'use client';
import { AdminLayout } from '@/components/admin/admin-layout';
import { PitchList } from '@/components/admin/pitch-list';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-6">Administración de Canchas</h1>
      <PitchList />
    </AdminLayout>
  );
}
