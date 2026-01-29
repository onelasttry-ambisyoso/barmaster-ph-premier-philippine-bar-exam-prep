import React, { useEffect, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Search, PlayCircle, Eye, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import { api } from '@/lib/api-client';
import { Codal } from '@shared/types';
import { toast } from 'sonner';
export function BrowsePage() {
  const [codals, setCodals] = useState<Codal[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  useEffect(() => {
    api<{ items: Codal[] }>('/api/codals')
      .then(res => setCodals(res.items))
      .catch(err => {
        console.error(err);
        toast.error("Failed to load library");
      })
      .finally(() => setLoading(false));
  }, []);
  const filteredCodals = codals.filter(c => 
    c.article.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <AppLayout container>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-serif font-bold">Codal Library</h1>
            <p className="text-muted-foreground">Browse all legal provisions available for practice.</p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search Article or Content..." 
              className="pl-10" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>
        {loading ? (
          <div className="flex flex-col items-center py-20 gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-muted-foreground font-sans">Indexing library...</p>
          </div>
        ) : filteredCodals.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed rounded-xl">
            <p className="text-muted-foreground font-sans">No matching provisions found.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCodals.map((codal) => (
              <Card key={codal.id} className="group hover:border-primary/30 transition-all hover:shadow-soft">
                <CardContent className="p-6 flex items-start gap-6">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-serif font-bold">{codal.article}</span>
                      <Badge variant="outline" className="font-sans font-medium">{codal.subject}</Badge>
                      <span className="text-xs text-muted-foreground font-mono">{codal.code}</span>
                    </div>
                    <p className="text-foreground/70 line-clamp-2 italic text-sm md:text-base leading-relaxed">
                      "{codal.text}"
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {codal.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-[10px] font-normal opacity-70">#{tag}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="sm" className="gap-2" asChild>
                      <Link to={`/practice?subject=${codal.subject}`}>
                        <PlayCircle className="w-4 h-4" /> Practice
                      </Link>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2" asChild>
                      <Link to={`/read/${codal.id}`}>
                        <Eye className="w-4 h-4" /> Read
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}