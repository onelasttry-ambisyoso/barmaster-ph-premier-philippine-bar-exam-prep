import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { format, subDays, startOfDay, isSameDay } from 'date-fns';
import { UserProgress } from '@shared/types';
interface MasteryHeatmapProps {
  progress: UserProgress[];
}
export function MasteryHeatmap({ progress }: MasteryHeatmapProps) {
  const data = useMemo(() => {
    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const date = startOfDay(subDays(new Date(), 29 - i));
      return {
        date,
        formatted: format(date, 'MMM dd'),
        count: progress.filter(p => p.lastReviewedAt && isSameDay(new Date(p.lastReviewedAt), date)).length
      };
    });
    return last30Days;
  }, [progress]);
  return (
    <Card className="shadow-soft border-border/50 bg-background overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-serif">Consistency Tracker</CardTitle>
        <CardDescription className="font-sans text-xs">Articles mastered over the last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis 
                dataKey="formatted" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                interval={6}
              />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-background border rounded-lg p-2 shadow-sm text-[10px] font-sans">
                        <p className="font-bold">{payload[0].payload.formatted}</p>
                        <p className="text-primary">{payload[0].value} provisions</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.count > 0 ? '#2563eb' : 'hsl(var(--muted)/0.3)'} 
                    opacity={entry.count > 5 ? 1 : entry.count > 2 ? 0.7 : 0.4}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-end gap-4 mt-4 text-[10px] font-sans font-bold uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-sm bg-blue-600/40" />
            <span>Light</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-sm bg-blue-600" />
            <span>Heavy Session</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}