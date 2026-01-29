import { diffWords } from 'diff';
export interface DiffSegment {
  value: string;
  added?: boolean;
  removed?: boolean;
}
export function calculateDiff(target: string, input: string): DiffSegment[] {
  // Normalize strings: remove extra whitespace, handle smart quotes
  const normalize = (s: string) => s.trim().replace(/[\u201C\u201D]/g, '"').replace(/[\u2018\u2019]/g, "'");
  return diffWords(normalize(target), normalize(input)) as DiffSegment[];
}
export interface SRSResult {
  interval: number;
  repetition: number;
  easeFactor: number;
  nextReview: string;
}
/**
 * SM-2 Algorithm Implementation
 * Quality: 0-5
 */
export function calculateSM2(
  quality: number,
  prevInterval: number,
  prevRepetition: number,
  prevEaseFactor: number
): SRSResult {
  let repetition = prevRepetition;
  let easeFactor = prevEaseFactor;
  let interval = prevInterval;
  if (quality >= 3) {
    if (repetition === 0) {
      interval = 1;
    } else if (repetition === 1) {
      interval = 6;
    } else {
      interval = Math.round(prevInterval * easeFactor);
    }
    repetition++;
  } else {
    repetition = 0;
    interval = 1;
  }
  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;
  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + interval);
  return {
    interval,
    repetition,
    easeFactor,
    nextReview: nextReview.toISOString()
  };
}
export function calculateAccuracy(target: string, input: string): number {
  const diffs = diffWords(target.trim(), input.trim());
  let matches = 0;
  let totalWords = 0;
  diffs.forEach(part => {
    const wordCount = part.value.trim().split(/\s+/).length;
    if (!part.added && !part.removed) {
      matches += wordCount;
    }
    if (!part.added) {
      totalWords += wordCount;
    }
  });
  return Math.round((matches / totalWords) * 100);
}