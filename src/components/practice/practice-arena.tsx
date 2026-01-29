import React, { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Codal } from '@shared/types';
import { calculateDiff, calculateAccuracy, DiffSegment } from '@/lib/study-engine';
import { cn } from '@/lib/utils';
import { CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
interface PracticeArenaProps {
  codal: Codal;
  onFinish: (quality: number) => void;
}
export function PracticeArena({ codal, onFinish }: PracticeArenaProps) {
  const [input, setInput] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [diff, setDiff] = useState<DiffSegment[]>([]);
  const [accuracy, setAccuracy] = useState(0);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    textAreaRef.current?.focus();
  }, []);
  const handleSubmit = () => {
    const d = calculateDiff(codal.text, input);
    const acc = calculateAccuracy(codal.text, input);
    setDiff(d);
    setAccuracy(acc);
    setIsSubmitted(true);
    if (acc > 95) confetti();
  };
  const handleReset = () => {
    setInput('');
    setIsSubmitted(false);
    setDiff([]);
    setAccuracy(0);
    textAreaRef.current?.focus();
  };
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-serif font-bold text-foreground">{codal.article}</h2>
        <p className="text-muted-foreground font-medium">{codal.code} • {codal.subject}</p>
      </div>
      <Card className="p-6 md:p-8 shadow-soft border-border/50 relative">
        {!isSubmitted ? (
          <div className="space-y-6">
            <Textarea
              ref={textAreaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type the provision here..."
              className="min-h-[200px] text-lg font-mono bg-secondary/30 resize-none border-none focus-visible:ring-1 focus-visible:ring-primary/20 p-4"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.metaKey) handleSubmit();
              }}
            />
            <div className="flex justify-between items-center text-muted-foreground text-sm">
              <p>⌘ + Enter to submit</p>
              <Button onClick={handleSubmit} className="btn-gradient px-8">
                Submit Recall
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="p-6 bg-secondary/20 rounded-lg leading-relaxed text-lg font-mono">
              {diff.map((part, i) => (
                <span
                  key={i}
                  className={cn(
                    part.added ? "bg-red-500/20 text-red-600 line-through" : 
                    part.removed ? "bg-green-500/20 text-green-700 font-bold underline" : 
                    "text-foreground"
                  )}
                >
                  {part.value}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-primary/5 rounded-lg border border-primary/10">
                <p className="text-2xl font-bold text-primary">{accuracy}%</p>
                <p className="text-xs uppercase text-muted-foreground font-semibold">Accuracy</p>
              </div>
              <div className="col-span-2 flex gap-2">
                <Button variant="outline" onClick={handleReset} className="flex-1 gap-2">
                  <RotateCcw className="w-4 h-4" /> Retry
                </Button>
                <Button onClick={() => onFinish(accuracy > 90 ? 5 : accuracy > 70 ? 3 : 1)} className="flex-1 gap-2">
                  Next Card <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>
      {isSubmitted && accuracy < 80 && (
        <div className="p-4 bg-muted/50 rounded-lg border border-border">
          <p className="text-xs uppercase font-bold text-muted-foreground mb-2">Original Text</p>
          <p className="text-serif text-foreground/80 leading-relaxed italic">{codal.text}</p>
        </div>
      )}
    </div>
  );
}