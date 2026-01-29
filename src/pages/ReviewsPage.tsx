import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PracticeArena } from '@/components/practice/practice-arena';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Loader2, ArrowLeft, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Codal, UserProgress, SubjectEnum } from '@shared/types';
import { api } from '@/lib/api-client';
import { calculateSM2 } from '@/lib/study-engine';
interface ReviewQueueItem {
  codal: Codal;
  progress: UserProgress;
}
const EMPTY_CODAL: Codal = {
  id: '',
  subject: SubjectEnum.CIVIL_LAW,
  code: '',
  article: '',
  text: '',
  tags: []
};
const EMPTY_PROGRESS: UserProgress = {
  id: '',
  codalId: '',
  nextReview: '',
  interval: 0,
  repetition: 0,
  easeFactor: 2.5
};
export function ReviewsPage() {
  const navigate = useNavigate();
  const [queue, setQueue] = useState<ReviewQueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    api<{ items: ReviewQueueItem[] }>('/api/reviews')
      .then(res => {
        setQueue(res.items);
        setLoading(false);
      })
      .catch(() => {
        toast.error('Failed to load review queue');
        setLoading(false);
      });
  }, []);
  useEffect(() => {
    if (!loading && queue.length > 0 && currentIndex >= queue.length) {
      const timer = setTimeout(() => {
        toast.success('Review queue cleared!');
        navigate('/');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, queue.length, loading, navigate]);
  const handleFinish = async (quality: number) => {
    const item = queue[currentIndex];
    if (!item) return;
    const srs = calculateSM2(
      quality,
      item.progress.interval,
      item.progress.repetition,
      item.progress.easeFactor
    );
    try {
      await api<UserProgress>('/api/progress', {
        method: 'POST',
        body: JSON.stringify({
          codalId: item.codal.id,
          ...srs,
          lastReviewedAt: new Date().toISOString()
        })
      });
      toast.success('Review saved!', {
        description: quality >= 3 ? 'Next review scheduled.' : 'Will review again soon.'
      });
      setCurrentIndex(prev => prev + 1);
    } catch (e) {
      toast.error('Failed to save progress');
    }
  };
  if (loading) {
    return (
      <AppLayout container>
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground font-sans text-sm">Loading review queue...</p>
        </div>
      </AppLayout>
    );
  }
  if (queue.length === 0) {
    return (
      <AppLayout container>
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
          <ArrowLeft className="w-16 h-16 text-muted-foreground opacity-50" />
          <div>
            <h2 className="text-2xl font-serif font-bold mb-2">All Caught Up!</h2>
            <p className="text-muted-foreground max-w-md font-sans">
              No reviews due right now. You're doing great! Start a fresh practice session or browse the library.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="btn-gradient">
              <Link to="/practice">Start Fresh Practice</Link>
            </Button>
            <Button variant="outline" asChild size="lg">
              <Link to="/browse">Browse Library</Link>
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }
  // Handle final transition state
  if (currentIndex >= queue.length) {
    return (
      <AppLayout container>
        <div className="flex flex-col items-center justify-center py-20 space-y-6 animate-in fade-in duration-500">
          <CheckCircle className="w-20 h-20 text-green-500" />
          <div className="text-center">
            <h2 className="text-3xl font-serif font-bold">Session Complete</h2>
            <p className="text-muted-foreground mt-2">Saving final results and returning home...</p>
          </div>
        </div>
      </AppLayout>
    );
  }
  const currentItem = queue[currentIndex];
  const progressPercent = Math.min(((currentIndex) / queue.length) * 100 + 5, 100);
  return (
    <AppLayout className="bg-gradient-to-br from-muted/20 to-background/50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="mb-8 text-center">
          <div className="w-full bg-muted h-2 rounded-full mb-4 overflow-hidden">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-500 shadow-glow"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-center gap-2 text-sm font-mono font-bold text-muted-foreground">
            <span>{currentIndex + 1}</span>
            <span className="text-foreground">/</span>
            <span>{queue.length}</span>
          </div>
        </div>
        <div className="relative min-h-[500px] mb-12">
          <div className="absolute inset-0 -z-10 translate-y-4 scale-95 opacity-20 blur-sm pointer-events-none">
            <div className="w-full h-full bg-card rounded-3xl border border-border shadow-lg" />
          </div>
          <div className="bg-card/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-border/20 p-2 sm:p-4">
            <PracticeArena
              key={currentItem.codal.id}
              codal={currentItem.codal}
              onFinish={handleFinish}
            />
          </div>
        </div>
        <div className="flex gap-4 justify-center items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
            className="h-12 w-12 rounded-full shadow-md hover:bg-accent"
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div className="px-6 py-2 bg-background/50 rounded-full border border-border/50 text-xs font-sans font-bold uppercase tracking-widest text-muted-foreground">
            {currentItem.codal.subject}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentIndex(prev => prev + 1)}
            className="h-12 w-12 rounded-full shadow-md hover:bg-accent"
            disabled={currentIndex + 1 === queue.length}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
        <div className="mt-8 text-center">
          <Button variant="link" onClick={() => navigate('/')} className="text-muted-foreground hover:text-foreground text-xs uppercase font-bold tracking-tighter">
            Exit Review Session
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}