import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Loader2, CheckCircle2, Upload, FileSearch, MessageSquareText, Database } from 'lucide-react';
import { useLogin, useUpdateLoginStreak } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const kaiFeatures = [
  { icon: Upload, text: 'Upload files & data sources' },
  { icon: FileSearch, text: 'Search documents instantly' },
  { icon: MessageSquareText, text: 'Ask Kai anything' },
  { icon: Database, text: 'Run SQL transformations' },
];

export default function Login() {
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const { mutate: login, isPending } = useLogin();
  const { mutate: updateStreak } = useUpdateLoginStreak();

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!username || !password) return;

    login({ data: { username, password } }, {
      onSuccess: () => {
        updateStreak(undefined, { onSuccess: () => setLocation('/') });
      },
      onError: () => {
        toast({
          title: "Login Failed",
          description: "Please check your credentials and try again.",
          variant: "destructive"
        });
      }
    });
  };

  const handleDemoLogin = () => {
    setUsername('demo_user');
    setPassword('password123');
    setTimeout(() => {
      login({ data: { username: 'demo_user', password: 'password123' } }, {
        onSuccess: () => {
          updateStreak(undefined, { onSuccess: () => setLocation('/') });
        }
      });
    }, 300);
  };

  return (
    <div className="min-h-screen w-full flex bg-background">
      {/* Left Panel - Kai Branding */}
      <div className="hidden lg:flex w-[420px] shrink-0 flex-col bg-[hsl(220,50%,17%)] relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 -left-20 w-64 h-64 bg-blue-400 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-0 w-48 h-48 bg-teal-400 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col h-full p-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-base">K</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">Kai</h1>
              <p className="text-white/40 text-[10px] tracking-widest uppercase font-medium mt-0.5">Feature Discovery</p>
            </div>
          </div>

          {/* Main copy */}
          <div className="flex-1 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-white leading-tight mb-4">
                Discover what<br />Kai can do for you
              </h2>
              <p className="text-white/50 text-sm leading-relaxed mb-8">
                A guided feature discovery assistant for new Kai users. Learn faster, work smarter.
              </p>

              <div className="space-y-3">
                {kaiFeatures.map((f, i) => {
                  const Icon = f.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 text-blue-300" />
                      </div>
                      <span className="text-white/70 text-sm">{f.text}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <p className="text-white/25 text-xs">© 2025 Kai Smart Feature Discovery</p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm space-y-7"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center">
              <span className="text-white font-bold text-sm">K</span>
            </div>
            <span className="font-bold text-foreground">Kai</span>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground tracking-tight">Sign in to Kai</h2>
            <p className="text-sm text-muted-foreground mt-1">Welcome back! Enter your credentials to continue.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="username" className="text-sm font-medium">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-10 text-sm bg-card border-border focus:border-primary"
                autoComplete="username"
                required
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                <span className="text-xs text-primary hover:underline cursor-pointer">Forgot password?</span>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-10 text-sm bg-card border-border focus:border-primary"
                autoComplete="current-password"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full h-10 text-sm font-semibold bg-primary hover:bg-primary/90 shadow-sm"
              disabled={isPending}
            >
              {isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              {isPending ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-background px-3 text-muted-foreground">or</span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full h-10 text-sm font-medium border-border"
            onClick={handleDemoLogin}
            disabled={isPending}
          >
            <CheckCircle2 className="w-3.5 h-3.5 mr-2 text-primary" />
            Try Demo Account
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            New to Kai?{' '}
            <span className="text-primary hover:underline cursor-pointer font-medium">Learn what Kai can do →</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
