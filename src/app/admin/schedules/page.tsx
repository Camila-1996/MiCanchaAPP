'use client';
import { AdminLayout } from '@/components/admin/admin-layout';
import { ScheduleEditor } from '@/components/admin/schedule-editor';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function SchedulesPage() {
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
      <h1 className="text-3xl font-bold mb-6">Administración de Horarios</h1>
      <ScheduleEditor />
    </AdminLayout>
  );
}
