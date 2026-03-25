import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useGetUserRewards } from '@workspace/api-client-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Flame, Star, Gift, Trophy } from 'lucide-react';
import { useSpeech } from '@/hooks/use-speech';

export default function Rewards() {
  const { data: rewards, isLoading } = useGetUserRewards();
  const { speak } = useSpeech();
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    if (rewards?.bonusEarned) {
      setShowCelebration(true);
      speak("Congratulations! You earned a streak bonus!");
      triggerConfetti();
    }
  }, [rewards, speak]);

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  if (isLoading || !rewards) {
    return <AppLayout><div className="flex justify-center p-20"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div></div></AppLayout>;
  }

  return (
    <AppLayout>
      <div className="space-y-8 pb-20 max-w-4xl mx-auto">
        
        {/* Rewards Hero Banner */}
        <div className="relative w-full rounded-3xl overflow-hidden shadow-xl">
          <img
            src={`${import.meta.env.BASE_URL}images/rewards-banner.png`}
            alt="Rewards"
            className="w-full h-44 md:h-60 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent flex flex-col justify-center px-8 md:px-12">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-lg mb-2">Your Rewards</h1>
            <p className="text-white/80 text-base md:text-lg max-w-md">Build habits, earn points, and unlock special capabilities.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Streak Card */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="p-8 rounded-3xl border-border bg-gradient-to-br from-orange-500/10 to-transparent relative overflow-hidden flex flex-col items-center text-center">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Flame className="w-32 h-32 text-orange-500" />
              </div>
              <div className="w-20 h-20 rounded-full bg-orange-500/20 text-orange-500 flex items-center justify-center mb-6">
                <Flame className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold mb-1">Current Streak</h2>
              <div className="text-6xl font-black text-orange-500 mb-4">{rewards.loginStreak} <span className="text-2xl text-foreground font-bold">Days</span></div>
              <p className="text-muted-foreground text-sm max-w-[200px]">Log in every day to keep your streak alive and earn multipliers!</p>
            </Card>
          </motion.div>

          {/* Points Card */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
            <Card className="p-8 rounded-3xl border-border bg-gradient-to-br from-primary/10 to-transparent relative overflow-hidden flex flex-col items-center text-center">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Star className="w-32 h-32 text-primary" />
              </div>
              <div className="w-20 h-20 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-6">
                <Star className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold mb-1">Total Points</h2>
              <div className="text-6xl font-black text-primary mb-4">{rewards.rewardPoints.toLocaleString()} <span className="text-2xl text-foreground font-bold">Pts</span></div>
              <p className="text-muted-foreground text-sm max-w-[200px]">Spend points to unlock advanced features and premium themes.</p>
            </Card>
          </motion.div>
        </div>

        {/* Milestone Progress */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="p-8 rounded-3xl border-border">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <img 
                src={`${import.meta.env.BASE_URL}images/reward-chest.png`} 
                alt="Treasure Chest" 
                className="w-32 h-32 drop-shadow-xl"
              />
              <div className="flex-1 w-full space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Gift className="w-5 h-5 text-accent" /> 
                      Next Milestone: {rewards.nextMilestone} Days
                    </h3>
                    <p className="text-muted-foreground">You're {rewards.progressPercent}% of the way there!</p>
                  </div>
                  <Trophy className="w-8 h-8 text-yellow-500 mb-1" />
                </div>
                
                <div className="relative pt-2">
                  <Progress value={rewards.progressPercent} className="h-4 rounded-full bg-muted" />
                  <div 
                    className="absolute top-0 w-6 h-6 bg-accent rounded-full border-4 border-card shadow-md -mt-1 -ml-3 transition-all duration-1000 ease-out" 
                    style={{ left: `${rewards.progressPercent}%` }}
                  />
                </div>
                
                <p className="text-sm font-medium text-center md:text-left text-primary">
                  Reward: +500 Bonus Points & "Power User" Badge
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

      </div>
    </AppLayout>
  );
}
