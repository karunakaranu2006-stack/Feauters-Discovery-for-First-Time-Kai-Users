import React from 'react';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { LayoutDashboard, Sparkles, Lightbulb, Trophy, UserCircle, LogOut, MessageSquareText } from 'lucide-react';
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
    <div className="kai-sidebar w-60 h-screen flex flex-col shrink-0 sticky top-0">
      {/* Logo / Brand */}
      <div className="px-5 py-5 flex items-center gap-2.5 border-b border-white/10">
        <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-sm">K</span>
        </div>
        <div>
          <h1 className="text-white font-bold text-base leading-none tracking-wide">Kai</h1>
          <p className="text-white/40 text-[10px] font-medium tracking-widest uppercase mt-0.5">Feature Discovery</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        <p className="text-white/30 text-[10px] font-semibold tracking-widest uppercase px-3 mb-3">Navigation</p>
        {navItems.map((item) => {
          const isActive = location === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-150 group relative text-sm
                  ${isActive
                    ? 'bg-white/15 text-white font-medium'
                    : 'text-white/60 hover:bg-white/8 hover:text-white/90'}
                `}
                onMouseEnter={() => speak(item.label)}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-primary' : ''}`} />
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Chat with Kai CTA */}
      <div className="px-3 pb-3">
        <div className="bg-primary/20 border border-primary/30 rounded-lg p-3 mb-3">
          <div className="flex items-center gap-2 mb-1.5">
            <MessageSquareText className="w-4 h-4 text-primary" />
            <span className="text-white text-xs font-semibold">Need help?</span>
          </div>
          <p className="text-white/50 text-[11px] leading-relaxed mb-2">Ask Kai anything about the platform features.</p>
          <div className="bg-primary text-white text-xs font-medium py-1.5 px-3 rounded-md text-center cursor-pointer hover:bg-primary/90 transition-colors">
            Open Kai Chat
          </div>
        </div>
      </div>

      {/* Logout */}
      <div className="px-3 pb-4 border-t border-white/10 pt-3">
        <button
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-all text-sm cursor-pointer"
          onClick={() => { speak("Logout"); handleLogout(); }}
          onMouseEnter={() => speak("Logout")}
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );
}
