'use client';

import AdminAuth from '@/components/AdminAuth';
import AdminDashboard from '@/components/AdminDashboard';

export default function AdminPage() {
  return (
    <AdminAuth>
      {(user) => <AdminDashboard user={user} />}
    </AdminAuth>
  );
}
