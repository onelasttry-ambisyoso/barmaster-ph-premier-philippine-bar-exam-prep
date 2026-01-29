import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CountdownTimer } from '@/components/ui/countdown-timer';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AppLayout } from '@/components/layout/AppLayout';
import { BookOpen, Zap, Target, History, Loader2, ArrowRight } from 'lucide-react';
import { SubjectEnum, UserProgress } from '@shared/types';
import { cn } from '@/lib/utils';
import { api } from '@/lib/api-client';
const SUBJECTS = [
  { name: SubjectEnum.POLITICAL_LAW, color: 'bg-pol-law', icon: Zap },
  { name: SubjectEnum.CIVIL_LAW, color: 'bg-civ-law', icon: BookOpen },
  { name: SubjectEnum.CRIMINAL_LAW, color: 'bg-crim-law', icon: Target },
  { name: SubjectEnum.REMEDIAL_LAW, color: 'bg-rem-law', icon: History },
];
export function HomePage() {
  const [dueCount, setDueCount] = useState<number | null>(null);
  const [totalProgress, setTotalProgress] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api<{ items: UserProgress[]; count: number }>('/api/progress')
      .then(res => {
        setDueCount(res.count);
        setTotalProgress(res.items.length);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);
  return (
    <AppLayout container>
      <div className="space-y-12">
        <header className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight">
            Padayon, Future Lawyer.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl font-sans leading-relaxed">
            Master the Philippine Bar codals through active recall and spaced repetition. Your daily grind leads to the roll.
          </p>
        </header>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <CountdownTimer />
          </div>
          <Card className="shadow-soft flex flex-col justify-center text-center p-6 border-primary/10 bg-secondary/20">
            <p className="text-5xl font-mono font-bold text-primary">
              {loading ? <Loader2 className="w-8 h-8 animate-spin mx-auto" /> : totalProgress}
            </p>
            <p className="text-sm font-sans font-semibold uppercase text-muted-foreground mt-2">Cards Mastered</p>
          </Card>
        </div>
        <section className="space-y-6">
          <div className="flex justify-between items-end">
            <h2 className="text-2xl font-serif font-semibold">Subjects</h2>
            <Link to="/browse" className="text-sm font-sans font-medium text-primary hover:underline flex items-center gap-1">
              Browse Library <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SUBJECTS.map((sub) => (
              <Link key={sub.name} to={`/practice?subject=${sub.name}`}>
                <Card className="group hover:shadow-md transition-all cursor-pointer border-none overflow-hidden relative h-32">
                  <div className={cn("absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity", sub.color)} />
                  <CardHeader className="relative z-10 p-5">
                    <sub.icon className={cn("w-6 h-6 mb-2", sub.color.replace('bg-', 'text-'))} />
                    <CardTitle className="text-lg font-serif">{sub.name}</CardTitle>
                    <CardDescription className="font-sans text-xs">Start Drills</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>
        <section className="bg-muted/30 rounded-2xl p-8 border border-border/50">
          <div className="flex flex-col md:flex-row items-center gap-8 font-sans">
            <div className="flex-1 space-y-4">
              <h3 className="text-2xl font-serif font-semibold">Reviews Due</h3>
              <p className="text-muted-foreground leading-relaxed">
                {dueCount === null ? "Loading your schedule..." : 
                 dueCount > 0 ? `You have ${dueCount} provisions due for review today.` : 
                 "You're all caught up! No provisions due for review today."}
              </p>
              <Button size="lg" className="btn-gradient" asChild disabled={dueCount === 0}>
                <Link to="/practice">
                  {dueCount && dueCount > 0 ? `Review ${dueCount} Cards` : 'Start Daily Review'}
                </Link>
              </Button>
            </div>
            <div className="w-full md:w-64 aspect-square bg-background rounded-xl border flex flex-col items-center justify-center text-center p-4">
               <History className="w-12 h-12 text-muted-foreground/20 mb-2" />
               <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Mastery Heatmap</p>
               <p className="text-[10px] text-muted-foreground/60 mt-1 italic">Coming in Phase 4</p>
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}