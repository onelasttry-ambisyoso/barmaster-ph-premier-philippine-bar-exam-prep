import React, { useEffect, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Search, PlayCircle, Eye, Loader2, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import { api } from '@/lib/api-client';
import { Codal, SubjectEnum } from '@shared/types';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
export function BrowsePage() {
  const [codals, setCodals] = useState<Codal[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newCodal, setNewCodal] = useState<Partial<Codal>>({
    subject: SubjectEnum.CIVIL_LAW,
    tags: []
  });
  const fetchCodals = () => {
    setLoading(true);
    api<{ items: Codal[] }>('/api/codals')
      .then(res => setCodals(res.items))
      .catch(err => {
        console.error(err);
        toast.error("Failed to load library");
      })
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    fetchCodals();
  }, []);
  const handleAddCodal = async () => {
    if (!newCodal.article || !newCodal.text || !newCodal.code) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      await api('/api/codals', {
        method: 'POST',
        body: JSON.stringify({ ...newCodal, tags: ['Custom'] })
      });
      toast.success("Custom provision added!");
      setIsDialogOpen(false);
      fetchCodals();
    } catch (e) {
      toast.error("Failed to add provision");
    }
  };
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
          <div className="flex items-center gap-3">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search Article..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="icon"><Plus className="w-4 h-4" /></Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add Custom Provision</DialogTitle>
                  <DialogDescription className="text-sm text-muted-foreground font-sans">Add a custom legal provision to expand your personal drill library with notes or missing codals.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4 font-sans">
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Select value={newCodal.subject} onValueChange={(v) => setNewCodal(prev => ({...prev, subject: v as SubjectEnum}))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {Object.values(SubjectEnum).map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Code Name (e.g., Civil Code)</Label>
                    <Input placeholder="RPC, Constitution, etc." value={newCodal.code || ''} onChange={e => setNewCodal(p => ({...p, code: e.target.value}))} />
                  </div>
                  <div className="space-y-2">
                    <Label>Article Number/Title</Label>
                    <Input placeholder="Article 1156" value={newCodal.article || ''} onChange={e => setNewCodal(p => ({...p, article: e.target.value}))} />
                  </div>
                  <div className="space-y-2">
                    <Label>Provision Text</Label>
                    <Textarea placeholder="An obligation is..." value={newCodal.text || ''} onChange={e => setNewCodal(p => ({...p, text: e.target.value}))} />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddCodal} className="btn-gradient w-full">Create Drill Card</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </header>
        {loading ? (
          <div className="flex flex-col items-center py-20 gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-muted-foreground font-sans">Indexing library...</p>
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