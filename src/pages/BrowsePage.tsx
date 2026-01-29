import React, { useEffect, useState, useCallback } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Search, PlayCircle, Eye, Loader2, Plus, Edit3, Trash2, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import { api } from '@/lib/api-client';
import { Codal, SubjectEnum } from '@shared/types';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
export function BrowsePage() {
  const [codals, setCodals] = useState<Codal[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState('');
  const fetchCodals = useCallback(() => {
    setLoading(true);
    api<{ items: Codal[] }>('/api/codals')
      .then(res => setCodals(res.items))
      .catch(() => {
        toast.error("Failed to load library");
      })
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    fetchCodals();
  }, [fetchCodals]);
  const fuzzyScore = (query: string, text: string): number => {
    const q = query.toLowerCase().trim();
    if (!q.length) return 1;
    const t = text.toLowerCase();
    let score = 0;
    for (let i = 0; i < q.length; i++) {
      if (t.includes(q[i])) score++;
    }
    return score / q.length;
  };
  const filteredCodals = codals
    .filter(c => selectedSubject === 'all' || c.subject === selectedSubject)
    .map(c => ({ 
      codal: c, 
      score: fuzzyScore(searchQuery, `${c.subject} ${c.code || ''} ${c.article} ${c.text}`.toLowerCase()) 
    }))
    .filter(({ score }) => score > 0.4)
    .sort((a, b) => b.score - a.score)
    .map(({ codal }) => codal);
  const [formCodal, setFormCodal] = useState<Partial<Codal>>({
    subject: SubjectEnum.CIVIL_LAW,
    tags: []
  });
  useEffect(() => {
    const editingCodal = editingId ? codals.find(c => c.id === editingId) ?? null : null;
    if (editingCodal) {
      setFormCodal(editingCodal);
      setIsDialogOpen(true);
    } else if (!isDialogOpen) {
      setFormCodal({ subject: SubjectEnum.CIVIL_LAW, tags: [] });
    }
  }, [editingId, codals, isDialogOpen]);
  const handleUpsert = async () => {
    if (!formCodal.article || !formCodal.text || !formCodal.code) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      const isCustom = formCodal.tags?.some(t => t.toLowerCase() === 'custom');
      const data = { 
        ...formCodal, 
        tags: isCustom ? formCodal.tags : [...(formCodal.tags || []), 'Edited']
      };
      const method = editingId ? 'PUT' : 'POST';
      const url = editingId ? `/api/codals/${editingId}` : '/api/codals';
      await api(url, {
        method,
        body: JSON.stringify(data)
      });
      toast.success(editingId ? 'Provision updated' : 'Custom provision added!');
      setIsDialogOpen(false);
      setEditingId(null);
      fetchCodals();
    } catch (e) {
      toast.error("Failed to save provision");
    }
  };
  const handleDelete = async (codalId: string) => {
    if (deleteId !== codalId) return;
    try {
      await api(`/api/codals/${codalId}`, { method: 'DELETE' });
      toast.success('Provision deleted');
      setDeleteId('');
      fetchCodals();
    } catch (e) {
      toast.error('Failed to delete');
    }
  };
  return (
    <AppLayout container>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-serif font-bold">Codal Library</h1>
            <p className="text-muted-foreground">Browse all legal provisions available for practice.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search provisions..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger className="w-full md:w-[180px]">
                <div className="flex items-center gap-2">
                  <Filter className="w-3 h-3 text-muted-foreground" />
                  <SelectValue placeholder="All Subjects" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {Object.values(SubjectEnum).map(s => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Dialog open={isDialogOpen} onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) setEditingId(null);
            }}>
              <DialogTrigger asChild>
                <Button className="gap-2 h-10 bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-md">
                  <Plus className="w-4 h-4" />
                  Add Custom
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>{editingId ? 'Edit Provision' : 'Add Custom Provision'}</DialogTitle>
                  <DialogDescription className="text-sm text-muted-foreground font-sans">
                    {editingId
                      ? 'Update the article or add personal study notes to this provision.'
                      : 'Add a custom legal provision to expand your personal drill library.'
                    }
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4 font-sans text-left">
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Select
                      value={formCodal.subject || SubjectEnum.CIVIL_LAW}
                      onValueChange={(v) => setFormCodal(prev => ({...prev, subject: v as SubjectEnum}))}
                    >
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {Object.values(SubjectEnum).map(s => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Code Name (e.g., Civil Code)</Label>
                    <Input
                      placeholder="RPC, Constitution, etc."
                      value={formCodal.code || ''}
                      onChange={e => setFormCodal(p => ({...p, code: e.target.value}))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Article Number/Title</Label>
                    <Input
                      placeholder="Article 1156"
                      value={formCodal.article || ''}
                      onChange={e => setFormCodal(p => ({...p, article: e.target.value}))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Provision Text</Label>
                    <Textarea
                      placeholder="An obligation is..."
                      className="min-h-[120px]"
                      value={formCodal.text || ''}
                      onChange={e => setFormCodal(p => ({...p, text: e.target.value}))}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <div className="flex flex-col sm:flex-row gap-2 w-full">
                    <DialogClose asChild>
                      <Button type="button" variant="outline" className="flex-1">
                        Cancel
                      </Button>
                    </DialogClose>
                    <Button onClick={handleUpsert} className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold flex-1">
                      {editingId ? 'Save Changes' : 'Create Drill Card'}
                    </Button>
                  </div>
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
        ) : filteredCodals.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed rounded-xl border-muted">
            <p className="text-muted-foreground font-sans">No provisions match your filters.</p>
            <Button variant="link" onClick={() => { setSearchQuery(''); setSelectedSubject('all'); }}>Clear Filters</Button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCodals.map((codal) => {
              const isCustom = codal.tags?.some(t => t.toLowerCase() === 'custom') ?? false;
              const isEdited = codal.tags?.some(t => t.toLowerCase() === 'edited') ?? false;
              return (
                <Card key={codal.id} className="group hover:border-primary/40 transition-all hover:shadow-soft hover:scale-[1.005]">
                  <CardContent className="p-6 flex items-start gap-6">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center flex-wrap gap-2">
                        <span className="text-lg font-serif font-bold">{codal.article}</span>
                        <Badge variant="outline" className="font-sans font-bold bg-primary/5 text-primary border-primary/20">{codal.subject}</Badge>
                        {isCustom ? (
                          <Badge variant="secondary" className="text-[10px] uppercase font-bold tracking-tighter">User</Badge>
                        ) : isEdited ? (
                          <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-tighter border-amber-200 text-amber-600 bg-amber-50">Annotated</Badge>
                        ) : (
                          <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-tighter opacity-50">Official</Badge>
                        )}
                        <span className="text-xs text-muted-foreground font-mono">{codal.code}</span>
                      </div>
                      <p className="text-foreground/70 line-clamp-2 italic text-sm md:text-base leading-relaxed">
                        "{codal.text}"
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {codal.tags?.filter(t => t !== 'Custom' && t !== 'Edited').map(tag => (
                          <Badge key={tag} variant="secondary" className="text-[10px] font-normal opacity-70">#{tag}</Badge>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-2 opacity-0 group-hover:opacity-100 transition-all">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 gap-1 text-xs"
                          onClick={() => setEditingId(codal.id)}
                        >
                          <Edit3 className="w-3 h-3" />
                          Edit
                        </Button>
                        {isCustom && (
                          <Dialog open={deleteId === codal.id} onOpenChange={(open) => !open && setDeleteId('')}>
                            <DialogTrigger asChild>
                              <Button variant="destructive" size="sm" className="h-8 px-2 gap-1 text-xs" onClick={() => setDeleteId(codal.id)}>
                                <Trash2 className="w-3 h-3" />
                                Delete
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <div className="space-y-4 text-left">
                                <p>Confirm deletion of <strong>{codal.article}</strong></p>
                                <p className="text-xs text-muted-foreground font-sans">This will permanently remove this custom provision from your library.</p>
                                <DialogFooter>
                                  <DialogClose asChild>
                                    <Button variant="outline">Cancel</Button>
                                  </DialogClose>
                                  <Button
                                    variant="destructive"
                                    onClick={() => handleDelete(codal.id)}
                                  >
                                    Confirm Delete
                                  </Button>
                                </DialogFooter>
                              </div>
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>
                    </div>
                    <div className="hidden sm:flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="sm" className="gap-2 h-9" asChild>
                        <Link to={`/practice?subject=${codal.subject}`}>
                          <PlayCircle className="w-4 h-4" /> Practice
                        </Link>
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2 h-9" asChild>
                        <Link to={`/read/${codal.id}`}>
                          <Eye className="w-4 h-4" /> Read
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}