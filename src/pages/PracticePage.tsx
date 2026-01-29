import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { PracticeArena } from '@/components/practice/practice-arena';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Codal, UserProgress } from '@shared/types';
import { api } from '@/lib/api-client';
import { calculateSM2 } from '@/lib/study-engine';
export function PracticePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const subject = searchParams.get('subject');
  const [codals, setCodals] = useState<Codal[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    api<{ items: Codal[] }>('/api/codals')
      .then(res => {
        const filtered = subject 
          ? res.items.filter(c => c.subject === subject)
          : res.items;
        setCodals(filtered);
      })
      .catch(e => {
        console.error(e);
        toast.error("Failed to load codals");
      })
      .finally(() => setLoading(false));
  }, [subject]);
  const currentCodal = codals[currentIndex];
  const handleFinish = async (quality: number) => {
    if (!currentCodal) return;
    try {
      // In a real app, we'd fetch the user's current progress for this card first.
      // For this phase, we calculate a fresh SRS state.
      const srsUpdate = calculateSM2(quality, 0, 0, 2.5);
      await api<UserProgress>('/api/progress', {
        method: 'POST',
        body: JSON.stringify({
          codalId: currentCodal.id,
          ...srsUpdate
        })
      });
      toast.success("Progress saved", {
        description: quality >= 3 ? "Scheduled for later review." : "Card reset for tomorrow."
      });
      if (currentIndex < codals.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        toast("Session Complete", { description: "You've reviewed all available cards." });
        navigate('/');
      }
    } catch (e) {
      toast.error("Failed to save progress");
    }
  };
  if (loading) {
    return (
      <AppLayout container>
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground font-sans">Loading study session...</p>
        </div>
      </AppLayout>
    );
  }
  if (!currentCodal) {
    return (
      <AppLayout container>
        <div className="text-center py-20 font-sans">
          <p className="text-xl text-muted-foreground">No provisions found for this subject.</p>
          <Button variant="link" onClick={() => navigate('/')}>Return Home</Button>
        </div>
      </AppLayout>
    );
  }
  return (
    <AppLayout className="bg-muted/10">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-8 gap-2 -ml-2 text-muted-foreground hover:text-foreground font-sans"
        >
          <ChevronLeft className="w-4 h-4" /> End Session
        </Button>
        <PracticeArena
          key={currentCodal.id}
          codal={currentCodal}
          onFinish={handleFinish}
        />
      </div>
    </AppLayout>
  );
}