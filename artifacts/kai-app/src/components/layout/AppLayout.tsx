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

  // Apply accessibility classes to document root
  useEffect(() => {
    const root = document.documentElement;
    root.className = ''; // Reset
    
    if (store.theme === 'dark') root.classList.add('dark');
    if (store.highContrast) root.classList.add('high-contrast');
    if (store.grayscale) root.classList.add('grayscale-mode');
    if (store.readableFont) root.classList.add('font-accessible');
    
    if (store.textSize === 'large') root.classList.add('text-size-large');
    if (store.textSize === 'xlarge') root.classList.add('text-size-xlarge');
  }, [store]);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-background text-foreground"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div></div>;
  }

  if (!user) return null; // Prevent flash before redirect

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground selection:bg-primary/30">
      <Sidebar />
      <main className="flex-1 h-full overflow-y-auto relative scroll-smooth">
        <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none -z-10" />
        <div className="p-6 md:p-8 lg:p-10 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
      <AccessibilityToolbar />
    </div>
  );
}
