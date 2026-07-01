import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';
import { useLanguage } from '../../context/LanguageContext';
import DashboardHome from './DashboardHome';
import PlaceholderPage from '../shared/PlaceholderPage';

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { t, isRTL } = useLanguage();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]" dir={isRTL ? 'rtl' : 'ltr'}>
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:ms-72">
        <AdminHeader
          title={t('admin.dashboard')}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="p-4 sm:p-6 max-w-[1600px] mx-auto">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="users" element={<PlaceholderPage titleKey="admin.users" />} />
            <Route path="branches" element={<PlaceholderPage titleKey="admin.branches" />} />
            <Route path="customers" element={<PlaceholderPage titleKey="admin.customers" />} />
            <Route path="bills" element={<PlaceholderPage titleKey="admin.bills" />} />
            <Route path="cashflow" element={<PlaceholderPage titleKey="admin.cashflow" />} />
            <Route path="reports" element={<PlaceholderPage titleKey="admin.reports" />} />
            <Route path="backup" element={<PlaceholderPage titleKey="admin.backup" />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
