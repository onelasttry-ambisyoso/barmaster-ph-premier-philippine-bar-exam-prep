import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CountdownTimer } from '@/components/ui/countdown-timer';
import { DollarSign, Package, Users, Gavel } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AppLayout } from '@/components/layout/AppLayout';
import { MasteryHeatmap } from '@/components/dashboard/MasteryHeatmap';
import { BookOpen, Zap, Target, History, Loader2, ArrowRight, Flame, ShieldCheck, Settings } from 'lucide-react';
import { SubjectEnum, UserProgress } from '@shared/types';
import { cn } from '@/lib/utils';
import { api } from '@/lib/api-client';
import { differenceInDays, isSameDay, subDays } from 'date-fns';
import { toast } from 'sonner';
const SUBJECTS = [
  { name: SubjectEnum.POLITICAL_LAW, color: 'bg-pol-law', icon: Zap },
  { name: SubjectEnum.CIVIL_LAW, color: 'bg-civ-law', icon: BookOpen },
  { name: SubjectEnum.CRIMINAL_LAW, color: 'bg-crim-law', icon: Target },
  { name: SubjectEnum.REMEDIAL_LAW, color: 'bg-rem-law', icon: History },
  { name: SubjectEnum.TAXATION_LAW, color: 'bg-orange-500 text-orange-400', icon: DollarSign },
  { name: SubjectEnum.MERCANTILE_LAW, color: 'bg-emerald-600 text-emerald-400', icon: Package },
  { name: SubjectEnum.LABOR_LAW, color: 'bg-amber-600 text-amber-400', icon: Users },
  { name: SubjectEnum.LEGAL_ETHICS, color: 'bg-slate-600 text-slate-200', icon: Gavel },
];
export function HomePage() {
  const [progressData, setProgressData] = useState<UserProgress[]>([]);
  const [dueCount, setDueCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api<{ items: UserProgress[]; count: number }>('/api/progress')
      .then(res => {
        setDueCount(res.count);
        setProgressData(res.items);
      })
      .catch(() => toast.error('Failed to load dashboard data'))
      .finally(() => setLoading(false));
  }, []);
  const streak = React.useMemo(() => {
    if (!progressData.length) return 0;
    const reviewDates = progressData
      .filter(p => p.lastReviewedAt)
      .map(p => new Date(p.lastReviewedAt!))
      .sort((a, b) => b.getTime() - a.getTime());
    let currentStreak = 0;
    let checkDate = new Date();
    for (const date of reviewDates) {
      if (isSameDay(date, checkDate)) {
        currentStreak++;
        checkDate = subDays(checkDate, 1);
      } else if (date < subDays(checkDate, 1)) {
        break;
      }
    }
    return currentStreak;
  }, [progressData]);  const badgesSection = React.useMemo(() => {
    const masteredRatio = progressData.length ? progressData.filter(p => p.repetition > 3).length / progressData.length : 0;
    const masteredPercent = Math.round(masteredRatio * 100);
    const badges = [];
    
    if (progressData.length === 0) {
      badges.push({ name: 'Aspiring Lex', icon: BookOpen, desc: 'Complete your first drill to start.' });
    }
    if (streak >= 7) badges.push({ name: 'Fire Streak', icon: Flame, desc: '7+ day streak' });
    if (masteredPercent > 70) badges.push({ name: 'Mastery Pro', icon: ShieldCheck, desc: `${masteredPercent}% cards mastered` });
    if (progressData.length > 100) badges.push({ name: 'Heavy Lifter', icon: Zap, desc: '100+ reviews logged' });
    return badges.length > 0 ? (
      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-semibold">Badges Earned</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {badges.map((b) => (
            <Card key={b.name} className="p-6 text-center">
              <b.icon className="w-12 h-12 mx-auto mb-3 text-primary opacity-75" />
              <CardTitle className="text-lg font-serif">{b.name}</CardTitle>
              <p className="text-sm text-muted-foreground font-sans">{b.desc}</p>
            </Card>
          ))}
        </div>
      </section>
    ) : null;
  }, [progressData, streak]);
  return (
    <AppLayout container>
      <div className="space-y-12">
        <header className="space-y-4 relative">
          <div className="flex justify-between items-start">
            <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight">
              Padayon, Future Lawyer.
            </h1>
            <Link to="/settings" className="p-2 hover:bg-accent rounded-full transition-colors" title="Settings">
              <Settings className="w-6 h-6 text-muted-foreground" />
            </Link>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl font-sans leading-relaxed">
            Master the Philippine Bar codals through active recall and spaced repetition. Your daily grind leads to the roll.
          </p>
        </header>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <CountdownTimer />
          </div>
          <Card className="shadow-soft flex flex-col justify-center text-center p-6 border-primary/10 bg-secondary/20 relative overflow-hidden">
            <div className="absolute -top-4 -right-4 opacity-5">
              <Flame className="w-24 h-24" />
            </div>
            <p className="text-5xl font-mono font-bold text-primary">
              {loading ? <Loader2 className="w-8 h-8 animate-spin mx-auto" /> : streak}
            </p>
            <p className="text-sm font-sans font-semibold uppercase text-muted-foreground mt-2 flex items-center justify-center gap-2">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" /> Daily Streak
            </p>
          </Card>
        </div>
        <section className="space-y-6">
          <div className="flex justify-between items-end">
            <h2 className="text-2xl font-serif font-semibold">Subjects</h2>
            <Link to="/browse" className="text-sm font-sans font-medium text-primary hover:underline flex items-center gap-1">
              Browse Library <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {SUBJECTS.map((sub) => (
              <Link key={sub.name} to={`/practice?subject=${sub.name}`}>
                <Card className="group hover:shadow-md transition-all cursor-pointer border-none overflow-hidden relative h-32">
                  <div className={cn("absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity", sub.color)} />
                  <CardHeader className="relative z-10 p-5">
                    <sub.icon className={cn("w-6 h-6 mb-2", sub.color.startsWith('bg-') ? sub.color.replace('bg-', 'text-') : sub.color.replace(/-\d{3}$/, '-400'))} />
                    <CardTitle className="text-lg font-serif">{sub.name}</CardTitle>
                    <CardDescription className="font-sans text-xs">Start Drills</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>
        
        {badgesSection}
        
        <section className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
             <MasteryHeatmap progress={progressData} />
          </div>
          <div className="lg:col-span-2 bg-muted/30 rounded-2xl p-8 border border-border/50 flex flex-col justify-center text-center space-y-4">
            <h3 className="text-2xl font-serif font-semibold">Reviews Due</h3>
            <p className="text-muted-foreground leading-relaxed">
              {dueCount === null ? "Loading your schedule..." : 
               dueCount > 0 ? `You have ${dueCount} provisions due for review today.` :
               "You're all caught up! No provisions due for review today."}
            </p>
            <Button size="lg" className={cn("btn-gradient w-full", dueCount && dueCount > 0 && "animate-pulse")} asChild disabled={dueCount === 0}>
              <Link to="/reviews">
                {dueCount && dueCount > 0 ? `Review ${dueCount} Cards` : 'Start Daily Review'}
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}