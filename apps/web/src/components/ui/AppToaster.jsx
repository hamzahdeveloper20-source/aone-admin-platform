import { Toaster } from 'react-hot-toast';

export default function AppToaster() {
  return (
    <Toaster
      position="top-center"
      gutter={12}
      toastOptions={{
        duration: 4000,
        className: 'hub-toast',
        style: {
          background: 'var(--bg-glass-strong)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-glass)',
          backdropFilter: 'blur(16px)',
          borderRadius: '16px',
          padding: '14px 18px',
          boxShadow: 'var(--shadow-glass)',
        },
        success: {
          iconTheme: { primary: '#10b981', secondary: '#fff' },
        },
        error: {
          iconTheme: { primary: '#f43f5e', secondary: '#fff' },
        },
      }}
    />
  );
}
