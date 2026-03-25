import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';
import { useLogin, useUpdateLoginStreak } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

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
        // Update streak upon successful login
        updateStreak(undefined, {
          onSuccess: () => {
             setLocation('/');
          }
        });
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
    // Give state time to update visually before submitting
    setTimeout(() => {
      login({ data: { username: 'demo_user', password: 'password123' } }, {
        onSuccess: () => {
          updateStreak(undefined, {
            onSuccess: () => setLocation('/')
          });
        }
      });
    }, 300);
  };

  return (
    <div className="min-h-screen w-full flex bg-background">
      {/* Left Panel - Image/Branding */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-zinc-950">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Abstract 3D gradient" 
          className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <div className="relative z-10 flex flex-col justify-end p-12 h-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/50">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-white">Kai Assistant</h1>
            </div>
            <p className="text-xl text-white/80 max-w-md font-light leading-relaxed">
              Discover powerful features, build better habits, and unlock your full potential with an assistant that learns how you work.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="w-full max-w-md space-y-8"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-2">Welcome Back</h2>
            <p className="text-muted-foreground">Sign in to access your dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input 
                  id="username" 
                  type="text" 
                  placeholder="Enter your username" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-12 bg-muted/50 border-transparent focus:bg-background focus:border-primary transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password">Password</Label>
                  <span className="text-sm text-primary hover:underline cursor-pointer">Forgot password?</span>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-muted/50 border-transparent focus:bg-background focus:border-primary transition-all"
                  required
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/25 transition-all hover:scale-[1.02]"
              disabled={isPending}
            >
              {isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
              {isPending ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or try the demo</span>
            </div>
          </div>

          <Button 
            variant="outline" 
            className="w-full h-12" 
            onClick={handleDemoLogin}
            disabled={isPending}
          >
            Use Demo Account
          </Button>

        </motion.div>
      </div>
    </div>
  );
}
