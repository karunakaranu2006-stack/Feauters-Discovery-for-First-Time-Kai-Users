import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGetAllFeatures } from '@workspace/api-client-react';
import { useSpeech } from '@/hooks/use-speech';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Filter, Layers, Zap, Database, Lock, Globe, ArrowRight } from 'lucide-react';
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
    switch (iconName) {
      case 'zap': return <Zap className="w-5 h-5" />;
      case 'database': return <Database className="w-5 h-5" />;
      case 'lock': return <Lock className="w-5 h-5" />;
      case 'globe': return <Globe className="w-5 h-5" />;
      default: return <Layers className="w-5 h-5" />;
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6 pb-16">

        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Feature Explorer</h1>
          <div className="page-header-accent" />
          <p className="text-sm text-muted-foreground mt-3">
            Browse all capabilities Kai offers. Filter by category or search to find exactly what you need.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between bg-card p-3 rounded-lg border border-border">
          <div className="flex flex-wrap gap-1.5">
            {categories.map(cat => (
              <button
                key={cat}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                }`}
                onClick={() => { setActiveCategory(cat); speak(`Filtering by ${cat}`); }}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              placeholder="Search features..."
              className="pl-8 h-8 text-sm bg-background border-border"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center p-20">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {filteredFeatures?.map(feature => (
              <motion.div
                key={feature.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.18 }}
              >
                <Card
                  className="h-full flex flex-col p-5 rounded-lg border border-border hover:border-primary/40 hover:shadow-md transition-all duration-200 group cursor-pointer"
                  onMouseEnter={() => speak(`${feature.name}. ${feature.description}`)}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    {getIcon(feature.icon)}
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors">{feature.name}</h3>
                  <p className="text-xs text-muted-foreground flex-1 mb-4 leading-relaxed">{feature.description}</p>

                  <div className="flex items-center justify-between pt-3 border-t border-border/60 mt-auto">
                    <Badge variant="secondary" className="bg-primary/8 text-primary text-[10px] font-medium border-0">
                      {feature.category}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground font-medium">
                      {feature.usageCount} uses
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}

            {filteredFeatures?.length === 0 && (
              <div className="col-span-full py-20 text-center flex flex-col items-center justify-center">
                <Filter className="w-8 h-8 text-muted-foreground/30 mb-3" />
                <h3 className="text-sm font-semibold">No features found</h3>
                <p className="text-xs text-muted-foreground mt-1">Try adjusting your filters or search query.</p>
              </div>
            )}
          </motion.div>
        )}

      </div>
    </AppLayout>
  );
}
