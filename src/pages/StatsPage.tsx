import React, { useEffect, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { SubjectEnum, UserProgress, Codal } from '@shared/types';
import { api } from '@/lib/api-client';
import { Loader2, TrendingUp, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
export function StatsPage() {
  const [data, setData] = useState<{ progress: UserProgress[], codals: Codal[] } | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    Promise.all([
      api<{ items: UserProgress[] }>('/api/progress'),
      api<{ items: Codal[] }>('/api/codals')
    ]).then(([p, c]) => {
      setData({ progress: p.items, codals: c.items });
    }).catch(() => toast.error('Failed to load stats data')).finally(() => setLoading(false));
  }, []);
  const stats = Object.values(SubjectEnum).map(sub => {
    const subCodals = data?.codals.filter(c => c.subject === sub) || [];
    const subProgress = data?.progress.filter(p => subCodals.some(c => c.id === p.codalId)) || [];
    const mastered = subProgress.filter(p => p.repetition > 3).length;
    const total = subCodals.length || 1;
    return {
      subject: sub,
      mastery: total > 0 ? Math.round((mastered / total) * 100) : 0,
      total,
      count: mastered
    };
  });
  if (loading || !data) return <AppLayout container><div className="flex justify-center py-20"><Loader2 className="animate-spin" /></div></AppLayout>;
  return (
    <AppLayout container>
      <div className="space-y-10">
        <header>
          <h1 className="text-4xl font-serif font-bold">Mastery Analytics</h1>
          <p className="text-muted-foreground mt-2">Quantitative breakdown of your Bar Exam readiness.</p>
        </header>
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Subject Proficiency
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={stats}>
                  <PolarGrid stroke="hsl(var(--muted-foreground)/0.2)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: 'hsl(var(--foreground))' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Mastery"
                    dataKey="mastery"
                    stroke="#2563eb"
                    fill="#2563eb"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                Focus Areas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {stats.map(s => (
                <div key={s.subject} className="space-y-2">
                  <div className="flex justify-between text-xs font-sans font-bold uppercase tracking-wider">
                    <span>{s.subject}</span>
                    <span className="text-muted-foreground">{s.count} / {s.total} Articles</span>
                  </div>
                  <Progress value={s.mastery} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}