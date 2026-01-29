import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { PracticeArena } from '@/components/practice/practice-arena';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Loader2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { Codal, UserProgress } from '@shared/types';
import { api } from '@/lib/api-client';
import { calculateSM2 } from '@/lib/study-engine';
import { cn } from '@/lib/utils';
interface ReviewQueueItem {
  codal: Codal;
  progress: UserProgress;
}
export function ReviewsPage() {
  const navigate = useNavigate();
  const [queue, setQueue] = useState<ReviewQueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [touchStartX, setTouchStartX] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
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
    if (currentIndex >= queue.length) {
      toast.success('Review queue cleared!');
      navigate('/');
    }
  }, [currentIndex, queue.length, navigate]);
  let currentItem = queue[currentIndex];
  if (!currentItem) currentItem = { codal: { id: '', subject: '' as any, code: '', article: '', text: '', tags: [] }, progress: { id: '', codalId: '', nextReview: '', interval: 0, repetition: 0, easeFactor: 0 } };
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
  const goToPrev = () => {
    setCurrentIndex(Math.max(0, currentIndex - 1));
    setDragX(0);
  };
  const goToNext = () => {
    setCurrentIndex(prev => prev + 1);
    setDragX(0);
  };
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    const dx = e.touches[0].clientX - touchStartX;
    if (Math.abs(dx) < 100) {
      setDragX(dx);
    }
  };
  const handleTouchEnd = () => {
    if (dragX > 80) {
      goToPrev();
    } else if (dragX < -80) {
      goToNext();
    }
    setDragX(0);
  };
  const handleMouseDown = (e: React.MouseEvent) => {
    setTouchStartX(e.clientX);
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (touchStartX !== 0) {
      const dx = e.clientX - touchStartX;
      if (Math.abs(dx) < 100) {
        setDragX(dx);
      }
    }
  };
  const handleMouseUp = () => {
    if (dragX > 80) {
      goToPrev();
    } else if (dragX < -80) {
      goToNext();
    }
    setTouchStartX(0);
    setDragX(0);
  };
  if (loading) {
    return (
      <AppLayout container>
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground font-sans">Loading review queue...</p>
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
              <a href="/practice">Start Fresh Practice</a>
            </Button>
            <Button variant="outline" asChild size="lg">
              <a href="/browse">Browse Library</a>
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }
  const progress = ((currentIndex + 1) / queue.length) * 100;
  return (
    <AppLayout className="bg-gradient-to-br from-muted/20 to-background/50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Progress Header */}
        <div className="mb-8 text-center">
          <div className="w-full bg-muted h-2 rounded-full mb-4 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-primary to-primary/70 h-2 rounded-full transition-all duration-500 shadow-glow"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-center gap-2 text-sm font-mono font-bold text-muted-foreground">
            <span>{currentIndex + 1}</span>
            <span className="text-foreground">/</span>
            <span>{queue.length}</span>
          </div>
        </div>
        {/* Deck Container */}
        <div 
          ref={containerRef}
          className="relative h-[600px] md:h-[700px] mb-12"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {/* Future cards (stack effect) */}
          {queue.slice(currentIndex + 1, currentIndex + 4).map((item, i) => (
            <div
              key={item.codal.id}
              className="absolute inset-0 opacity-20 scale-90 transition-all duration-300 blur-sm"
              style={{
                zIndex: 10 - i,
                transform: `translateY(${i * 8}px) scale(${0.95 - i * 0.02})`
              }}
            >
              <div className="w-full h-full bg-muted/30 rounded-2xl shadow-2xl border border-border/20" />
            </div>
          ))}
          {/* Previous cards (stack effect) */}
          {queue.slice(Math.max(0, currentIndex - 3), currentIndex).map((item, i) => {
            const prevIndex = currentIndex - 1 - i;
            return (
              <div
                key={item.codal.id}
                className="absolute inset-0 opacity-15 scale-85 transition-all duration-300 blur-sm"
                style={{
                  zIndex: 5 - i,
                  transform: `translateY(${i * 12}px) scale(${0.90 - i * 0.02})`
                }}
              >
                <div className="w-full h-full bg-muted/20 rounded-2xl shadow-xl border border-border/10" />
              </div>
            );
          })}
          {/* Current Card */}
          <div
            className={cn(
              "practice-arena-wrapper absolute inset-4 md:inset-8 bg-card/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-border/20 transition-all duration-300 hover:shadow-glow",
              "touch-none select-none"
            )}
            style={{
              transform: `translateX(${dragX}px)`,
              zIndex: 100
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
          >
            <PracticeArena
              key={currentItem.codal.id}
              codal={currentItem.codal}
              onFinish={handleFinish}
            />
          </div>
        </div>
        {/* Navigation Controls */}
        <div className="flex gap-4 justify-center items-center">
          <Button
            variant="ghost"
            size="lg"
            onClick={goToPrev}
            className="h-14 w-14 rounded-full p-0 shadow-lg hover:shadow-glow"
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            size="lg"
            onClick={goToNext}
            className="px-12 h-14 rounded-full shadow-lg hover:shadow-glow btn-gradient font-sans font-bold tracking-wide"
          >
            {currentIndex + 1 === queue.length ? 'Finish' : 'Next'}
            <ChevronRight className="w-5 h-5 ml-1" />
          </Button>
        </div>
        {/* Swipe Hint */}
        <div className="mt-8 text-center text-xs text-muted-foreground font-sans tracking-wide uppercase flex items-center justify-center gap-2">
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-muted to-transparent" />
          Swipe left/right or use buttons
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-muted to-transparent" />
        </div>
      </div>
    </AppLayout>
  );
}