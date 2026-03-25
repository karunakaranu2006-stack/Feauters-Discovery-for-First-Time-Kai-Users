import React, { useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { AccessibilityToolbar } from './AccessibilityToolbar';
import { useAppStore } from '@/store/use-app-store';
import { useGetCurrentUser } from '@workspace/api-client-react';
import { useLocation } from 'wouter';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const store = useAppStore();
  const { data: user, isLoading, isError } = useGetCurrentUser({
    query: { retry: false }
  });
  const [_, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && (isError || !user)) {
      setLocation('/login');
    }
  }, [user, isLoading, isError, setLocation]);

  useEffect(() => {
    const root = document.documentElement;
    root.className = '';

    if (store.theme === 'dark') root.classList.add('dark');
    if (store.highContrast) root.classList.add('high-contrast');
    if (store.grayscale) root.classList.add('grayscale-mode');
    if (store.readableFont) root.classList.add('font-accessible');

    if (store.textSize === 'large') root.classList.add('text-size-large');
    if (store.textSize === 'xlarge') root.classList.add('text-size-xlarge');
  }, [store]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="flex flex-col items-center gap-4">
          <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center">
            <span className="text-white font-bold">K</span>
          </div>
          <div className="animate-spin rounded-full h-6 w-6 border-2 border-primary border-t-transparent" />
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground selection:bg-primary/20">
      <Sidebar />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-14 border-b border-border bg-card flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Kai</span>
            <span>/</span>
            <span>Feature Discovery</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-xs">
                {user?.username?.[0]?.toUpperCase() ?? 'U'}
              </div>
              <span className="text-sm font-medium text-foreground">{user?.username}</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 h-full overflow-y-auto">
          <div className="p-6 md:p-8 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
      <AccessibilityToolbar />
    </div>
  );
}
