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
    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  if (isLoading || !rewards) {
    return (
      <AppLayout>
        <div className="flex justify-center p-20">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6 pb-16 max-w-3xl">

        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Your Rewards</h1>
          <div className="page-header-accent" />
          <p className="text-sm text-muted-foreground mt-3">
            Build daily habits, earn points, and unlock special Kai capabilities along the way.
          </p>
        </div>

        {showCelebration && (
          <div className="bg-primary/8 border border-primary/25 rounded-lg p-4 flex items-center gap-3">
            <Trophy className="w-5 h-5 text-primary shrink-0" />
            <p className="text-sm font-semibold text-primary">Streak milestone reached! You earned a bonus +50 points.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Streak Card */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="p-6 rounded-lg border border-orange-200 dark:border-orange-900/40 bg-orange-50 dark:bg-orange-950/20 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/40 text-orange-500 flex items-center justify-center mb-4">
                <Flame className="w-6 h-6" />
              </div>
              <h2 className="text-sm font-semibold text-foreground mb-1">Current Streak</h2>
              <div className="text-5xl font-black text-orange-500 mb-1">{rewards.loginStreak}</div>
              <p className="text-xs text-muted-foreground">consecutive days</p>
              <p className="text-xs text-muted-foreground/70 mt-2 max-w-[160px]">Log in daily to keep your streak and earn multipliers</p>
            </Card>
          </motion.div>

          {/* Points Card */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
            <Card className="p-6 rounded-lg border border-primary/20 bg-primary/5 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Star className="w-6 h-6" />
              </div>
              <h2 className="text-sm font-semibold text-foreground mb-1">Total Points</h2>
              <div className="text-5xl font-black text-primary mb-1">{rewards.rewardPoints.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">points earned</p>
              <p className="text-xs text-muted-foreground/70 mt-2 max-w-[160px]">Redeem points for premium features and themes</p>
            </Card>
          </motion.div>
        </div>

        {/* Milestone Progress */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
          <Card className="p-6 rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-4">
              <Gift className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Next Milestone: {rewards.nextMilestone} Days</h3>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progress toward {rewards.nextMilestone}-day streak</span>
                <span className="font-medium text-foreground">{rewards.progressPercent}%</span>
              </div>
              <div className="relative">
                <Progress value={rewards.progressPercent} className="h-2.5 rounded-full bg-muted" />
              </div>
              <p className="text-xs font-medium text-primary">
                Reward: +500 Bonus Points & "Power User" badge unlocked
              </p>
            </div>

            <div className="mt-5 flex items-center gap-3 pt-4 border-t border-border">
              <img
                src={`${import.meta.env.BASE_URL}images/reward-chest.png`}
                alt="Treasure Chest"
                className="w-12 h-12 drop-shadow-md"
              />
              <div>
                <p className="text-xs font-semibold text-foreground">Keep going!</p>
                <p className="text-xs text-muted-foreground">You're {rewards.progressPercent}% of the way to the next milestone.</p>
              </div>
              <Trophy className="w-5 h-5 text-amber-500 ml-auto" />
            </div>
          </Card>
        </motion.div>

      </div>
    </AppLayout>
  );
}
