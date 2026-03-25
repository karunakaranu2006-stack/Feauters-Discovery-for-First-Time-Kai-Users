import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Mic, ArrowRight, Zap, BellRing, Info, Sparkles, Volume2, Upload, FileSearch, MessageSquareText, Database, Play, BookOpen } from 'lucide-react';
import { useGetCurrentUser, useGetFeatureSuggestions } from '@workspace/api-client-react';
import { useAppStore, translations } from '@/store/use-app-store';
import { useSpeech } from '@/hooks/use-speech';
import { useVoiceCommand } from '@/hooks/use-voice-command';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { AppLayout } from '@/components/layout/AppLayout';

const quickActions = [
  {
    icon: Upload,
    label: 'Upload a File',
    description: 'Import data sources, CSVs, or documents into Kai',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
  {
    icon: FileSearch,
    label: 'Search Documents',
    description: 'Find any file, table, or transformation instantly',
    color: 'text-teal-500',
    bg: 'bg-teal-500/10',
  },
  {
    icon: MessageSquareText,
    label: 'Ask Kai a Question',
    description: 'Chat with Kai about your data or workflow',
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
  },
  {
    icon: Database,
    label: 'Browse Transformations',
    description: 'View and manage SQL or Python transformations',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
  {
    icon: Play,
    label: 'Run a Job',
    description: 'Trigger a pipeline or data flow manually',
    color: 'text-green-500',
    bg: 'bg-green-500/10',
  },
  {
    icon: BookOpen,
    label: 'View Documentation',
    description: 'Explore guides, tutorials, and API references',
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
  },
];

export default function Dashboard() {
  const { data: user } = useGetCurrentUser();
  const { data: suggestions, isLoading: suggestionsLoading } = useGetFeatureSuggestions({ context: 'dashboard' });
  const { language } = useAppStore();
  const t = translations[language];
  const { speak } = useSpeech();
  const [searchQuery, setSearchQuery] = useState('');

  const { isListening, startListening, stopListening } = useVoiceCommand((text) => {
    setSearchQuery(text);
  });

  const [showInactivityTip, setShowInactivityTip] = useState(false);
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const resetTimer = () => {
      setShowInactivityTip(false);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowInactivityTip(true), 10000);
    };
    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keydown', resetTimer);
    resetTimer();
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keydown', resetTimer);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.07 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35 } }
  };

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <AppLayout>
      <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8 pb-16">

        {/* Page Header */}
        <motion.div variants={itemVariants}>
          <p className="text-sm font-medium text-muted-foreground mb-1">{greeting}</p>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, <span className="text-primary">{user?.username ?? 'Explorer'}</span>
          </h1>
          <div className="page-header-accent mt-2" />
          <p className="text-muted-foreground text-sm mt-3">
            Here's what Kai can help you with today. Start with a quick action or explore recommended features.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center bg-card rounded-lg border border-border shadow-sm p-1 max-w-2xl">
            <Search className="w-4 h-4 text-muted-foreground ml-3 shrink-0" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isListening ? 'Listening...' : 'Search features, ask Kai anything...'}
              className="border-0 shadow-none focus-visible:ring-0 bg-transparent text-sm"
            />
            <Button
              variant={isListening ? 'destructive' : 'ghost'}
              size="icon"
              className={`rounded-md mr-1 h-8 w-8 transition-all ${isListening ? 'animate-pulse' : ''}`}
              onClick={isListening ? stopListening : startListening}
            >
              <Mic className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Inactivity Tip */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: showInactivityTip ? 1 : 0, height: showInactivityTip ? 'auto' : 0 }}
          className="overflow-hidden"
        >
          <div className="bg-primary/8 border border-primary/20 rounded-lg p-3.5 flex items-start gap-3">
            <Info className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-primary">Need a hand?</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Try one of the quick actions below, or use the microphone to ask Kai a question out loud.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions — Getting Started */}
        <motion.div variants={itemVariants}>
          <h2 className="text-base font-semibold text-foreground mb-1">Getting Started</h2>
          <p className="text-xs text-muted-foreground mb-4">The most common things new Kai users do first.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {quickActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  className="bg-card border border-border rounded-lg p-4 flex items-start gap-3 cursor-pointer hover:border-primary/40 hover:shadow-sm transition-all group"
                  onMouseEnter={() => speak(action.label)}
                >
                  <div className={`w-9 h-9 rounded-lg ${action.bg} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-4.5 h-4.5 ${action.color}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{action.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{action.description}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-primary shrink-0 mt-0.5 ml-auto opacity-0 group-hover:opacity-100 transition-all" />
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Recommendations */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                Recommended for You
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">Personalized based on your usage patterns.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {suggestionsLoading
              ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-lg" />)
              : suggestions?.map((feature) => (
                <Card
                  key={feature.id}
                  className="p-5 rounded-lg hover:shadow-md hover:border-primary/30 transition-all duration-200 cursor-pointer group border-border"
                  onMouseEnter={() => speak(feature.title)}
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3 group-hover:scale-105 transition-transform">
                    {feature.icon === 'zap' && <Zap className="w-4 h-4" />}
                    {feature.icon === 'bell' && <BellRing className="w-4 h-4" />}
                    {!['zap', 'bell'].includes(feature.icon) && <Sparkles className="w-4 h-4" />}
                  </div>
                  <h3 className="font-semibold text-sm text-foreground mb-1">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{feature.description}</p>
                  <div className="mt-3 flex items-center text-xs font-semibold text-primary group-hover:translate-x-0.5 transition-transform">
                    {feature.action} <ArrowRight className="w-3 h-3 ml-1" />
                  </div>
                </Card>
              ))}
          </div>
        </motion.div>

        {/* Kai Tip Box */}
        <motion.div variants={itemVariants}>
          <div className="bg-card border border-border rounded-lg p-5 flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-base">K</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">{t.did_you_know}</p>
              <p className="text-xs text-muted-foreground mt-1 max-w-lg leading-relaxed">
                You can customize how Kai looks and sounds using the accessibility toolbar on the right side. Try <strong>High Contrast</strong> mode or the <strong>Readable Font</strong> option for a better experience.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="shrink-0 text-xs"
              onClick={() => speak("You can customize how Kai looks and sounds by clicking the settings gear.")}
            >
              <Volume2 className="w-3 h-3 mr-1.5" /> Read Aloud
            </Button>
          </div>
        </motion.div>

      </motion.div>
    </AppLayout>
  );
}
