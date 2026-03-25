import React from 'react';
import { motion } from 'framer-motion';
import { useGetStarterTemplates } from '@workspace/api-client-react';
import { useSpeech } from '@/hooks/use-speech';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlayCircle, Copy, MessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Suggestions() {
  const { data: templates, isLoading } = useGetStarterTemplates();
  const { speak } = useSpeech();
  const { toast } = useToast();

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "You can now paste this prompt anywhere.",
    });
    speak("Prompt copied to clipboard");
  };

  const handleTry = (prompt: string) => {
    toast({
      title: "Action Initiated",
      description: `Trying prompt: "${prompt.substring(0, 30)}..."`,
    });
    speak("Initiating action");
  };

  return (
    <AppLayout>
      <div className="space-y-8 pb-20 max-w-5xl mx-auto">
        
        {/* Suggestions Hero Banner */}
        <div className="relative w-full rounded-3xl overflow-hidden shadow-xl">
          <img
            src={`${import.meta.env.BASE_URL}images/suggestions-banner.png`}
            alt="Starter Templates"
            className="w-full h-44 md:h-60 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent flex flex-col justify-center px-8 md:px-12">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-lg mb-2">Starter Templates</h1>
            <p className="text-white/80 text-base md:text-lg max-w-md">
              Not sure what to ask Kai? Use these pre-built prompts to instantly get started.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {isLoading ? (
            <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent"></div></div>
          ) : (
            templates?.map((template, idx) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-6 md:p-8 rounded-3xl border-border/50 hover:shadow-xl transition-shadow bg-gradient-to-br from-card to-card hover:from-card hover:to-primary/5">
                  <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 mb-1">
                        <MessageSquare className="w-5 h-5 text-primary" />
                        <h3 className="text-xl font-bold">{template.title}</h3>
                      </div>
                      <p className="text-muted-foreground">{template.description}</p>
                      
                      <div className="mt-4 p-4 rounded-xl bg-muted/50 border border-border font-mono text-sm relative group">
                        {template.prompt}
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => handleCopy(template.prompt)}
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex md:flex-col gap-3 w-full md:w-auto shrink-0">
                      <Button 
                        className="w-full rounded-xl py-6 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                        onClick={() => handleTry(template.prompt)}
                        onMouseEnter={() => speak(`Try ${template.title}`)}
                      >
                        <PlayCircle className="w-5 h-5 mr-2" /> Try This
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>

      </div>
    </AppLayout>
  );
}
