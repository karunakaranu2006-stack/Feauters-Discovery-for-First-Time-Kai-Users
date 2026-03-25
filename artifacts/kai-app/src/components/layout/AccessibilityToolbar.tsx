import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings2, Type, Contrast, Monitor, Volume2, X, Sun, Moon } from 'lucide-react';
import { useAppStore } from '@/store/use-app-store';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export function AccessibilityToolbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const store = useAppStore();

  const cycleTextSize = () => {
    const sizes: ('normal' | 'large' | 'xlarge')[] = ['normal', 'large', 'xlarge'];
    const idx = sizes.indexOf(store.textSize);
    store.setTextSize(sizes[(idx + 1) % sizes.length]);
  };

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col items-end group">
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className="mb-4 bg-card/90 backdrop-blur-md p-3 rounded-2xl shadow-2xl border border-border/50 flex flex-col gap-2"
          >
            <div className="flex justify-between items-center px-2 pb-2 mb-1 border-b border-border/50">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Accessibility</span>
              <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>

            <ToolbarBtn 
              icon={<Type className="w-5 h-5" />} 
              label={`Text Size: ${store.textSize}`} 
              onClick={cycleTextSize} 
              active={store.textSize !== 'normal'} 
            />
            
            <ToolbarBtn 
              icon={<Contrast className="w-5 h-5" />} 
              label="High Contrast" 
              onClick={() => store.setHighContrast(!store.highContrast)} 
              active={store.highContrast} 
            />
            
            <ToolbarBtn 
              icon={<Monitor className="w-5 h-5" />} 
              label="Grayscale" 
              onClick={() => store.setGrayscale(!store.grayscale)} 
              active={store.grayscale} 
            />
            
            <ToolbarBtn 
              icon={<Type className="w-5 h-5" />} 
              label="Readable Font" 
              onClick={() => store.setReadableFont(!store.readableFont)} 
              active={store.readableFont} 
            />
            
            <ToolbarBtn 
              icon={<Volume2 className="w-5 h-5" />} 
              label="Voice Assistant (TTS)" 
              onClick={() => store.setTtsEnabled(!store.ttsEnabled)} 
              active={store.ttsEnabled} 
            />

            <ToolbarBtn 
              icon={store.theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />} 
              label="Toggle Theme" 
              onClick={store.toggleTheme} 
              active={false} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            onClick={() => setIsOpen(!isOpen)}
            size="icon"
            className="h-12 w-12 rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground transition-transform hover:scale-105"
          >
            <Settings2 className="w-6 h-6" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">Accessibility Menu</TooltipContent>
      </Tooltip>
    </div>
  );
}

function ToolbarBtn({ icon, label, onClick, active }: { icon: React.ReactNode, label: string, onClick: () => void, active: boolean }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant={active ? "default" : "outline"}
          size="icon"
          onClick={onClick}
          className="w-12 h-12 rounded-xl transition-all"
        >
          {icon}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="left">{label}</TooltipContent>
    </Tooltip>
  );
}
