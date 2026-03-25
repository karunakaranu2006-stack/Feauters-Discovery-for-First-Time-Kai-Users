import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { useGetUserProfile, useGetRecentActivity } from '@workspace/api-client-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { History, ShieldCheck, Mail, Calendar, Activity } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Profile() {
  const { data: profile, isLoading: profileLoading } = useGetUserProfile();
  const { data: activity, isLoading: activityLoading } = useGetRecentActivity();

  return (
    <AppLayout>
      <div className="space-y-8 max-w-5xl mx-auto pb-20">

        {/* Profile Hero Banner */}
        <div className="relative w-full rounded-3xl overflow-hidden shadow-xl">
          <img
            src={`${import.meta.env.BASE_URL}images/profile-banner.png`}
            alt="Profile"
            className="w-full h-44 md:h-60 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent flex flex-col justify-center px-8 md:px-12">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-lg mb-2">My Profile</h1>
            <p className="text-white/80 text-base md:text-lg max-w-md">Your stats, badges, and activity all in one place.</p>
          </div>
        </div>

        {/* Header Profile Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-8 rounded-3xl overflow-hidden relative border-border/50 shadow-lg">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-primary to-accent opacity-20" />
            
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start pt-8">
              <Avatar className="w-32 h-32 border-4 border-card shadow-xl">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.username || 'user'}`} />
                <AvatarFallback className="text-4xl bg-primary/20 text-primary">
                  {profile?.username?.[0]?.toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 text-center md:text-left space-y-4">
                <div>
                  <h1 className="text-3xl font-extrabold">{profile?.username}</h1>
                  <p className="text-muted-foreground flex items-center justify-center md:justify-start gap-2 mt-1">
                    <Mail className="w-4 h-4" /> {profile?.username}@example.com
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <Badge variant="secondary" className="px-3 py-1 text-sm bg-primary/10 text-primary hover:bg-primary/20">
                    <ShieldCheck className="w-4 h-4 mr-1" /> Pro Member
                  </Badge>
                  <Badge variant="outline" className="px-3 py-1 text-sm">
                    {profile?.rewardPoints} Points
                  </Badge>
                  <Badge variant="outline" className="px-3 py-1 text-sm border-orange-500/30 text-orange-500">
                    {profile?.loginStreak} Day Streak
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Details */}
          <motion.div className="lg:col-span-1 space-y-6" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <Card className="p-6 rounded-2xl border-border/50">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <InfoIcon /> Account Details
              </h3>
              <div className="space-y-4">
                <DetailRow icon={<Calendar />} label="Joined" value="January 2024" />
                <DetailRow 
                  icon={<History />} 
                  label="Last Login" 
                  value={profile?.lastLoginDate ? format(new Date(profile.lastLoginDate), 'PPp') : 'Just now'} 
                />
                <DetailRow icon={<Activity />} label="Status" value="Active" valueColor="text-green-500" />
              </div>
            </Card>
          </motion.div>

          {/* Activity Log */}
          <motion.div className="lg:col-span-2 space-y-6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Card className="p-6 rounded-2xl border-border/50 h-full">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <History className="w-5 h-5 text-primary" /> Recent Activity
              </h3>
              
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:ml-2.5 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary/20 before:to-transparent">
                {activityLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex gap-4 items-center">
                      <Skeleton className="w-5 h-5 rounded-full shrink-0" />
                      <div className="space-y-2 w-full"><Skeleton className="h-4 w-1/2" /><Skeleton className="h-3 w-1/4" /></div>
                    </div>
                  ))
                ) : activity?.length === 0 ? (
                  <p className="text-muted-foreground italic pl-8">No recent activity found.</p>
                ) : (
                  activity?.slice(0, 8).map((item) => (
                    <div key={item.id} className="relative flex items-center justify-between pl-8 group">
                      <div className="absolute left-0 w-5 h-5 bg-background border-2 border-primary/40 rounded-full group-hover:border-primary transition-colors" />
                      <div>
                        <p className="font-medium">{item.action}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{format(new Date(item.timestamp), 'MMM d, h:mm a')}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </motion.div>
        </div>

      </div>
    </AppLayout>
  );
}

function DetailRow({ icon, label, value, valueColor = "text-foreground" }: { icon: React.ReactNode, label: string, value: string, valueColor?: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-muted-foreground">
        <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
          {icon}
        </div>
        <span className="text-sm font-medium">{label}</span>
      </div>
      <span className={`text-sm font-semibold ${valueColor}`}>{value}</span>
    </div>
  );
}

function InfoIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>;
}
