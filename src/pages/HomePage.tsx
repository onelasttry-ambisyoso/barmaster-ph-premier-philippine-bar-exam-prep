import React from 'react';
import { Link } from 'react-router-dom';
import { CountdownTimer } from '@/components/ui/countdown-timer';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AppLayout } from '@/components/layout/AppLayout';
import { BookOpen, Zap, Target, History } from 'lucide-react';
import { SubjectEnum } from '@shared/types';
import { cn } from '@/lib/utils';
const SUBJECTS = [
  { name: SubjectEnum.POLITICAL_LAW, color: 'bg-pol-law', icon: Zap },
  { name: SubjectEnum.CIVIL_LAW, color: 'bg-civ-law', icon: BookOpen },
  { name: SubjectEnum.CRIMINAL_LAW, color: 'bg-crim-law', icon: Target },
  { name: SubjectEnum.REMEDIAL_LAW, color: 'bg-rem-law', icon: History },
];
export function HomePage() {
  return (
    <AppLayout container>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12 space-y-12">
          <header className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight">
              Padayon, Future Lawyer.
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl font-sans">
              Master the codals through active recall and spaced repetition. Your daily grind leads to the roll.
            </p>
          </header>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <CountdownTimer />
            </div>
            <Card className="shadow-soft flex flex-col justify-center text-center p-6 border-primary/10">
              <p className="text-5xl font-mono font-bold text-primary">0</p>
              <p className="text-sm font-sans font-semibold uppercase text-muted-foreground mt-2">Day Streak</p>
            </Card>
          </div>
          <section className="space-y-6">
            <div className="flex justify-between items-end">
              <h2 className="text-2xl font-serif font-semibold">Subjects</h2>
              <Link to="/browse" className="text-sm font-sans font-medium text-primary hover:underline">View all library</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SUBJECTS.map((sub) => (
                <Link key={sub.name} to={`/practice?subject=${sub.name}`}>
                  <Card className="group hover:shadow-md transition-all cursor-pointer border-none overflow-hidden relative">
                    <div className={cn("absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity", sub.color)} />
                    <CardHeader className="relative z-10">
                      <sub.icon className={cn("w-6 h-6 mb-2", sub.color.replace('bg-', 'text-'))} />
                      <CardTitle className="text-lg font-serif">{sub.name}</CardTitle>
                      <CardDescription className="font-sans">0% Mastered</CardDescription>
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
                <p className="text-muted-foreground">You have no provisions due for review today. Keep the memory fresh!</p>
                <Button size="lg" className="btn-gradient" asChild>
                  <Link to="/practice">Start Daily Review</Link>
                </Button>
              </div>
              <div className="w-full md:w-64 aspect-square bg-background rounded-xl border flex items-center justify-center text-muted-foreground/20 italic">
                Analytics Placeholder
              </div>
            </div>
          </section>
        </div>
      </div>
    </AppLayout>
  );
}