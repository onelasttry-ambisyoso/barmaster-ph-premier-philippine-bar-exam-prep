import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { MOCK_CODALS } from '@shared/mock-data';
import { PracticeArena } from '@/components/practice/practice-arena';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';
export function PracticePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const subject = searchParams.get('subject');
  const filteredCodals = subject 
    ? MOCK_CODALS.filter(c => c.subject === subject)
    : MOCK_CODALS;
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentCodal = filteredCodals[currentIndex];
  const handleFinish = (quality: number) => {
    toast.success("Progress saved!", {
      description: `SRS updated with quality score ${quality}.`
    });
    if (currentIndex < filteredCodals.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      toast("Session Complete", {
        description: "You've reviewed all cards in this session."
      });
      navigate('/');
    }
  };
  if (!currentCodal) {
    return (
      <AppLayout container>
        <div className="text-center py-20">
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
          className="mb-8 gap-2 -ml-2 text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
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