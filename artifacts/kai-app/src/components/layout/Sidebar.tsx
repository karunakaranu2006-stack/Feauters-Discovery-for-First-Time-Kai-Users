import React from 'react';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { LayoutDashboard, Sparkles, Lightbulb, Trophy, UserCircle, LogOut } from 'lucide-react';
import { useAppStore, translations } from '@/store/use-app-store';
import { useSpeech } from '@/hooks/use-speech';
import { Button } from '@/components/ui/button';
import { useLogout } from '@workspace/api-client-react';

export function Sidebar() {
  const [location] = useLocation();
  const { language } = useAppStore();
  const t = translations[language];
  const { speak } = useSpeech();
  const { mutate: logout } = useLogout();

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        window.location.href = '/login';
      }
    });
  };

  const navItems = [
    { href: '/', icon: LayoutDashboard, label: t.dashboard },
    { href: '/features', icon: Sparkles, label: t.features },
    { href: '/suggestions', icon: Lightbulb, label: t.suggestions },
    { href: '/rewards', icon: Trophy, label: t.rewards },
    { href: '/profile', icon: UserCircle, label: t.profile },
  ];

  return (
    <div className="w-72 h-screen flex flex-col bg-card/50 backdrop-blur-xl border-r border-border shrink-0 sticky top-0">
      <div className="p-6 pb-2 flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-lg shadow-primary/20">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
          Kai
        </h1>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}>
              <div 
                className={`
                  flex items-center gap-4 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 group relative
                  ${isActive 
                    ? 'text-primary bg-primary/10 font-semibold' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'}
                `}
                onMouseEnter={() => speak(item.label)}
              >
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-primary/10 rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className={`w-5 h-5 relative z-10 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span className="relative z-10">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <Button 
          variant="ghost" 
          className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={() => {
            speak("Logout");
            handleLogout();
          }}
          onMouseEnter={() => speak("Logout")}
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </Button>
      </div>
    </div>
  );
}
