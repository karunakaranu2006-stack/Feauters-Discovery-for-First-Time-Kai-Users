import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Mic, ArrowRight, Zap, BellRing, Info, Sparkles, Volume2 } from 'lucide-react';
import { useGetCurrentUser, useGetFeatureSuggestions } from '@workspace/api-client-react';
import { useAppStore, translations } from '@/store/use-app-store';
import { useSpeech } from '@/hooks/use-speech';
import { useVoiceCommand } from '@/hooks/use-voice-command';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { AppLayout } from '@/components/layout/AppLayout';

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

  // Inactivity tracking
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
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <AppLayout>
      <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8 pb-20">

        {/* Hero Banner with overlay text */}
        <motion.div variants={itemVariants} className="relative w-full rounded-3xl overflow-hidden shadow-2xl">
          <img
            src={`${import.meta.env.BASE_URL}images/dashboard-banner.png`}
            alt="Kai Dashboard Hero"
            className="w-full h-52 md:h-72 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent flex flex-col justify-center px-8 md:px-12">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-lg mb-2">
              {t.welcome}, <span className="text-violet-300">{user?.username ?? "Explorer"}</span> 👋
            </h1>
            <p className="text-white/80 text-base md:text-lg max-w-md">What would you like to explore today?</p>
          </div>
        </motion.div>

        {/* Voice Search Bar */}
        <motion.div variants={itemVariants} className="relative group">
          <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl group-focus-within:bg-primary/30 transition-all" />
          <div className="relative flex items-center bg-card rounded-2xl border border-border/50 shadow-sm p-1">
            <Search className="w-5 h-5 text-muted-foreground ml-3" />
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isListening ? "Listening..." : t.search}
              className="border-0 shadow-none focus-visible:ring-0 bg-transparent"
            />
            <Button 
              variant={isListening ? "destructive" : "ghost"} 
              size="icon" 
              className={`rounded-xl mr-1 transition-all ${isListening ? 'animate-pulse' : ''}`}
              onClick={isListening ? stopListening : startListening}
            >
              <Mic className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        {/* Inactivity Tip */}
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: showInactivityTip ? 1 : 0, height: showInactivityTip ? 'auto' : 0 }}
          className="overflow-hidden"
        >
          <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 flex items-start gap-3 text-accent-foreground">
            <Info className="w-5 h-5 text-accent mt-0.5" />
            <div>
              <p className="font-medium text-accent">Need some help?</p>
              <p className="text-sm opacity-90">Try clicking one of the suggested features below to get started, or use the microphone to ask Kai a question.</p>
            </div>
          </div>
        </motion.div>

        {/* Suggestions Grid */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" /> 
              Recommended for You
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suggestionsLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-48 rounded-2xl" />
              ))
            ) : suggestions?.map((feature) => (
              <Card 
                key={feature.id} 
                className="group p-6 rounded-2xl hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 cursor-pointer overflow-hidden border border-border/50 hover:border-primary/30 relative"
                onMouseEnter={() => speak(feature.title)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                      {feature.icon === 'zap' && <Zap className="w-6 h-6" />}
                      {feature.icon === 'bell' && <BellRing className="w-6 h-6" />}
                      {feature.icon === 'sparkles' && <Sparkles className="w-6 h-6" />}
                      {!['zap', 'bell', 'sparkles'].includes(feature.icon) && <Sparkles className="w-6 h-6" />}
                    </div>
                    <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{feature.description}</p>
                  </div>
                  <div className="mt-6 flex items-center text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform">
                    {feature.action} <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Did You Know — mascot section */}
        <motion.div variants={itemVariants} className="mt-12 bg-gradient-to-r from-card to-primary/5 rounded-3xl p-8 border border-border shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/20 blur-3xl rounded-full" />
          <img 
            src={`${import.meta.env.BASE_URL}images/kai-mascot.png`} 
            alt="Kai Mascot" 
            className="w-32 h-32 md:w-48 md:h-48 drop-shadow-2xl animate-in slide-in-from-bottom-4 duration-1000"
          />
          <div className="flex-1 relative z-10 text-center md:text-left">
            <h3 className="text-2xl font-bold mb-3">{t.did_you_know}</h3>
            <p className="text-lg text-muted-foreground max-w-xl">
              You can customize how Kai looks and sounds by clicking the settings gear on the right side of the screen. Try out the <strong>High Contrast</strong> mode or the <strong>Readable Font</strong> option!
            </p>
            <Button className="mt-6 rounded-full px-8" size="lg" onClick={() => speak("You can customize how Kai looks and sounds by clicking the settings gear.")}>
              <Volume2 className="w-4 h-4 mr-2" /> Read Aloud
            </Button>
          </div>
        </motion.div>

      </motion.div>
    </AppLayout>
  );
}
