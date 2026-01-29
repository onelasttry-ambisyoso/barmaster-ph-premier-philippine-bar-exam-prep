import React, { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Codal } from '@shared/types';
import { calculateDiff, calculateAccuracy, DiffSegment } from '@/lib/study-engine';
import { cn } from '@/lib/utils';
import { CheckCircle2, RotateCcw, ArrowRight, Award } from 'lucide-react';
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
  }, [codal.id]);
  const handleSubmit = () => {
    if (!input.trim()) return;
    const d = calculateDiff(codal.text, input);
    const acc = calculateAccuracy(codal.text, input);
    setDiff(d);
    setAccuracy(acc);
    setIsSubmitted(true);
    if (acc > 90) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };
  const handleReset = () => {
    setInput('');
    setIsSubmitted(false);
    setDiff([]);
    setAccuracy(0);
    setTimeout(() => textAreaRef.current?.focus(), 50);
  };
  const getMasteryLevel = (acc: number) => {
    if (acc >= 95) return { label: 'Perfect Recall', color: 'bg-green-600 dark:bg-green-500' };
    if (acc >= 85) return { label: 'High Mastery', color: 'bg-blue-600 dark:bg-blue-500' };
    if (acc >= 70) return { label: 'Passing', color: 'bg-yellow-600 dark:bg-yellow-500' };
    return { label: 'Needs Review', color: 'bg-red-600 dark:bg-red-500' };
  };
  const mastery = getMasteryLevel(accuracy);
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">{codal.article}</h2>
        <p className="text-muted-foreground font-sans font-medium uppercase tracking-widest text-[10px]">
          {codal.code} • {codal.subject}
        </p>
      </div>
      <Card className="p-4 md:p-8 shadow-soft border-border/50 relative overflow-hidden bg-background">
        <div className="absolute top-0 left-0 w-full h-1 bg-primary/10" />
        {!isSubmitted ? (
          <div className="space-y-6">
            <Textarea
              ref={textAreaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Begin typing the provision exactly as written..."
              className="min-h-[200px] md:min-h-[300px] text-lg md:text-xl font-mono bg-secondary/20 resize-none border border-input focus-visible:ring-2 focus-visible:ring-primary/20 p-4 md:p-6 leading-relaxed"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
            />
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-muted-foreground text-[10px] font-sans uppercase tracking-tight">
                Tip: <kbd className="px-1 bg-muted rounded border">⌘</kbd> + <kbd className="px-1 bg-muted rounded border">Enter</kbd> to check
              </p>
              <Button onClick={handleSubmit} className="btn-gradient w-full sm:w-auto px-8" disabled={!input.trim()}>
                Evaluate Recall
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="p-6 bg-secondary/30 dark:bg-muted/10 rounded-xl border border-border shadow-inner leading-relaxed text-lg md:text-xl font-mono text-foreground/90">
              {diff.map((part, i) => (
                <span
                  key={i}
                  className={cn(
                    part.added ? "bg-red-500/20 text-red-700 dark:text-red-400 line-through decoration-red-500/50" :
                    part.removed ? "bg-green-500/20 text-green-800 dark:text-green-300 font-bold underline decoration-green-600" :
                    "text-foreground/80"
                  )}
                >
                  {part.value}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center justify-center p-6 bg-primary/5 rounded-xl border border-primary/10">
                <p className="text-4xl font-mono font-bold text-primary">{accuracy}%</p>
                <div className="flex items-center gap-1 mt-1">
                  <Award className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] uppercase text-muted-foreground font-bold tracking-tighter">Precision Score</span>
                </div>
              </div>
              <div className="md:col-span-2 flex flex-col justify-center gap-4">
                <div className="flex items-center gap-2">
                  <Badge className={cn("text-white px-3 py-1", mastery.color)}>
                    {mastery.label}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground font-sans italic">
                    {accuracy >= 90 ? "Excellent. Scheduled for long-term retention." : "Keep practicing this provision."}
                  </span>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={handleReset} className="flex-1 gap-2 font-sans h-12">
                    <RotateCcw className="w-4 h-4" /> Try Again
                  </Button>
                  <Button
                    onClick={() => onFinish(accuracy > 90 ? 5 : accuracy > 70 ? 3 : 1)}
                    className="flex-1 gap-2 btn-gradient font-sans h-12"
                  >
                    Next Provision <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>
      {isSubmitted && accuracy < 95 && (
        <div className="p-4 md:p-6 bg-muted/30 rounded-xl border border-border/50 animate-in slide-in-from-top-4 duration-500">
          <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Official Reference
          </p>
          <p className="font-serif text-base md:text-lg text-foreground/70 leading-relaxed italic border-l-2 border-primary/20 pl-4">
            {codal.text}
          </p>
        </div>
      )}
    </div>
  );
}