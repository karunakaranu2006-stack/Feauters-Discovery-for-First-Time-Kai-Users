import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGetAllFeatures } from '@workspace/api-client-react';
import { useSpeech } from '@/hooks/use-speech';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Filter, Layers, Zap, Database, Lock, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = ["All", "Productivity", "Security", "Integrations", "Analytics"];

export default function Features() {
  const { data: features, isLoading } = useGetAllFeatures();
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { speak } = useSpeech();

  const filteredFeatures = features?.filter(f => {
    const matchesCat = activeCategory === "All" || f.category === activeCategory;
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.description.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'zap': return <Zap className="w-8 h-8" />;
      case 'database': return <Database className="w-8 h-8" />;
      case 'lock': return <Lock className="w-8 h-8" />;
      case 'globe': return <Globe className="w-8 h-8" />;
      default: return <Layers className="w-8 h-8" />;
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8 pb-20">

        {/* Feature Explorer Hero Banner */}
        <div className="relative w-full rounded-3xl overflow-hidden shadow-xl">
          <img
            src={`${import.meta.env.BASE_URL}images/features-banner.png`}
            alt="Feature Explorer"
            className="w-full h-44 md:h-60 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent flex flex-col justify-center px-8 md:px-12">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-lg mb-2">Feature Explorer</h1>
            <p className="text-white/80 text-base md:text-lg max-w-md">Discover all the capabilities Kai offers to enhance your workflow.</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-4 rounded-2xl border border-border shadow-sm">
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map(cat => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                className={`rounded-full ${activeCategory === cat ? 'shadow-md shadow-primary/25' : ''}`}
                onClick={() => {
                  setActiveCategory(cat);
                  speak(`Filtering by ${cat}`);
                }}
              >
                {cat}
              </Button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search features..." 
              className="pl-9 rounded-full bg-muted/50 border-transparent focus:bg-background"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center p-20"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div></div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredFeatures?.map(feature => (
              <motion.div
                key={feature.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <Card 
                  className="h-full flex flex-col p-6 rounded-2xl border border-border/50 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 group cursor-pointer"
                  onMouseEnter={() => speak(`${feature.name}. ${feature.description}`)}
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                    {getIcon(feature.icon)}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.name}</h3>
                  <p className="text-sm text-muted-foreground flex-1 mb-6">{feature.description}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border/50 mt-auto">
                    <Badge variant="secondary" className="bg-secondary/10 text-secondary hover:bg-secondary/20 font-medium">
                      {feature.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground font-medium">
                      {feature.usageCount} uses
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
            
            {filteredFeatures?.length === 0 && (
              <div className="col-span-full py-20 text-center flex flex-col items-center justify-center">
                <Filter className="w-12 h-12 text-muted-foreground/30 mb-4" />
                <h3 className="text-xl font-semibold">No features found</h3>
                <p className="text-muted-foreground mt-2">Try adjusting your filters or search query.</p>
              </div>
            )}
          </motion.div>
        )}

      </div>
    </AppLayout>
  );
}
