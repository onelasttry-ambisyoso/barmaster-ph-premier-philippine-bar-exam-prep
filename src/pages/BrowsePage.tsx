import React from 'react';
import { MOCK_CODALS } from '@shared/mock-data';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Search, PlayCircle, Eye } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
export function BrowsePage() {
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
            <Input placeholder="Search Article or Content..." className="pl-10" />
          </div>
        </header>
        <div className="space-y-4">
          {MOCK_CODALS.map((codal) => (
            <Card key={codal.id} className="group hover:border-primary/30 transition-colors">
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
                      <Badge key={tag} variant="secondary" className="text-2xs font-normal opacity-70">#{tag}</Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm" className="gap-2" asChild>
                    <Link to={`/practice?subject=${codal.subject}`}>
                      <PlayCircle className="w-4 h-4" /> Practice
                    </Link>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Eye className="w-4 h-4" /> Read
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}