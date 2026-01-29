import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { ChevronLeft, PlayCircle, BookOpen } from 'lucide-react';
import { Codal } from '@shared/types';
import { api } from '@/lib/api-client';
export function ReadPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [codal, setCodal] = useState<Codal | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!id) return;
    api<Codal>(`/api/codals/${id}`)
      .then(setCodal)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);
  if (loading) return <AppLayout container><div className="animate-pulse h-64 bg-muted rounded-lg" /></AppLayout>;
  if (!codal) return <AppLayout container><div className="text-center py-20">Provision not found.</div></AppLayout>;
  return (
    <AppLayout container>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12 space-y-12">
          <Button variant="ghost" onClick={() => navigate(-1)} className="gap-2 -ml-2 text-muted-foreground hover:text-foreground font-sans">
            <ChevronLeft className="w-4 h-4" /> Back to Library
          </Button>
          <article className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="space-y-4 border-b pb-8">
              <div className="flex items-center gap-2 text-primary font-sans font-bold uppercase tracking-widest text-xs">
                <BookOpen className="w-4 h-4" />
                {codal.subject} • {codal.code}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight">
                {codal.article}
              </h1>
            </header>
            <div className="prose prose-slate prose-lg max-w-none">
              <p className="text-2xl md:text-3xl font-serif leading-relaxed text-foreground/90 italic first-letter:text-5xl first-letter:font-bold first-letter:mr-3 first-letter:float-left">
                {codal.text}
              </p>
            </div>
            <footer className="pt-12 border-t flex flex-col md:flex-row gap-4 items-center justify-between font-sans">
              <div className="flex gap-2">
                {codal.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">#{tag}</span>
                ))}
              </div>
              <Button size="lg" className="btn-gradient w-full md:w-auto gap-2" asChild>
                <Link to={`/practice?subject=${codal.subject}`}>
                  <PlayCircle className="w-5 h-5" /> Master this Provision
                </Link>
              </Button>
            </footer>
          </article>
        </div>
      </div>
    </AppLayout>
  );
}