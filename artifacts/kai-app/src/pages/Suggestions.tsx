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
    toast({ title: "Copied to clipboard", description: "You can now paste this prompt anywhere." });
    speak("Prompt copied to clipboard");
  };

  const handleTry = (prompt: string) => {
    toast({ title: "Action Initiated", description: `Trying: "${prompt.substring(0, 40)}..."` });
    speak("Initiating action");
  };

  return (
    <AppLayout>
      <div className="space-y-6 pb-16 max-w-4xl">

        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Starter Templates</h1>
          <div className="page-header-accent" />
          <p className="text-sm text-muted-foreground mt-3">
            Not sure what to ask Kai? Use these ready-made prompts to instantly get value from the platform.
          </p>
        </div>

        <div className="space-y-4">
          {isLoading ? (
            <div className="flex justify-center py-10">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
            </div>
          ) : (
            templates?.map((template, idx) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
              >
                <Card className="p-5 rounded-lg border border-border hover:border-primary/30 hover:shadow-sm transition-all">
                  <div className="flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
                    <div className="flex-1 space-y-2 min-w-0">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                          <MessageSquare className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <h3 className="text-sm font-semibold text-foreground">{template.title}</h3>
                      </div>
                      <p className="text-xs text-muted-foreground">{template.description}</p>

                      <div className="mt-2 p-3 rounded-md bg-muted border border-border font-mono text-xs relative group leading-relaxed">
                        {template.prompt}
                        <button
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-background"
                          onClick={() => handleCopy(template.prompt)}
                        >
                          <Copy className="w-3 h-3 text-muted-foreground" />
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-2 w-full md:w-auto shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs h-8"
                        onClick={() => handleCopy(template.prompt)}
                        onMouseEnter={() => speak(`Copy ${template.title}`)}
                      >
                        <Copy className="w-3 h-3 mr-1.5" /> Copy
                      </Button>
                      <Button
                        size="sm"
                        className="text-xs h-8 bg-primary hover:bg-primary/90"
                        onClick={() => handleTry(template.prompt)}
                        onMouseEnter={() => speak(`Try ${template.title}`)}
                      >
                        <PlayCircle className="w-3 h-3 mr-1.5" /> Try This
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
