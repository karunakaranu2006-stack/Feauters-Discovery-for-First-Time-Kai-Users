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
      <div className="space-y-6 max-w-4xl pb-16">

        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
          <div className="page-header-accent" />
          <p className="text-sm text-muted-foreground mt-3">
            Your account details, badges, and recent activity in Kai.
          </p>
        </div>

        {/* Profile Card */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-6 rounded-lg border border-border">
            <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
              <Avatar className="w-16 h-16 border-2 border-border">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.username || 'user'}`} />
                <AvatarFallback className="text-xl bg-primary/10 text-primary font-bold">
                  {profile?.username?.[0]?.toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold text-foreground">{profile?.username}</h2>
                <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <Mail className="w-3.5 h-3.5" /> {profile?.username}@example.com
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-0 font-medium">
                    <ShieldCheck className="w-3 h-3 mr-1" /> Pro Member
                  </Badge>
                  <Badge variant="outline" className="text-xs font-medium">
                    {profile?.rewardPoints?.toLocaleString()} Points
                  </Badge>
                  <Badge variant="outline" className="text-xs font-medium border-orange-400/40 text-orange-500">
                    🔥 {profile?.loginStreak} Day Streak
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Account Details */}
          <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <Card className="p-5 rounded-lg border border-border h-full">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary" /> Account Details
              </h3>
              <div className="space-y-3">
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
          <motion.div className="lg:col-span-2" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
            <Card className="p-5 rounded-lg border border-border h-full">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <History className="w-4 h-4 text-primary" /> Recent Activity
              </h3>

              <div className="space-y-3 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px before:h-full before:w-px before:bg-border">
                {activityLoading
                  ? Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex gap-3 items-center pl-6">
                      <Skeleton className="w-4 h-4 rounded-full shrink-0" />
                      <div className="space-y-1.5 w-full">
                        <Skeleton className="h-3 w-1/2" />
                        <Skeleton className="h-2.5 w-1/4" />
                      </div>
                    </div>
                  ))
                  : activity?.length === 0
                    ? <p className="text-xs text-muted-foreground italic pl-6">No recent activity found.</p>
                    : activity?.slice(0, 8).map((item) => (
                      <div key={item.id} className="relative flex items-center justify-between pl-6 group">
                        <div className="absolute left-0 w-4 h-4 bg-background border border-border rounded-full group-hover:border-primary transition-colors" />
                        <div>
                          <p className="text-xs font-medium text-foreground">{item.action}</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">
                            {format(new Date(item.timestamp), 'MMM d, h:mm a')}
                          </p>
                        </div>
                      </div>
                    ))}
              </div>
            </Card>
          </motion.div>
        </div>

      </div>
    </AppLayout>
  );
}

function DetailRow({ icon, label, value, valueColor = "text-foreground" }: {
  icon: React.ReactNode; label: string; value: string; valueColor?: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-muted-foreground">
        <div className="w-7 h-7 rounded-md bg-muted flex items-center justify-center [&>svg]:w-3.5 [&>svg]:h-3.5">
          {icon}
        </div>
        <span className="text-xs font-medium">{label}</span>
      </div>
      <span className={`text-xs font-semibold ${valueColor}`}>{value}</span>
    </div>
  );
}
