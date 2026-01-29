import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Download, Upload, ShieldAlert, Database, Loader2 } from 'lucide-react';
import { api } from '@/lib/api-client';
import { toast } from 'sonner';
import { Codal, UserProgress } from '@shared/types';
export function SettingsPage() {
  const [importing, setImporting] = useState(false);
  const [resetting, setResetting] = useState(false);
  const handleExport = async () => {
    try {
      toast.loading('Preparing backup...', { id: 'export' });
      const [codalsRes, progressRes] = await Promise.all([
        api<{ items: Codal[] }>('/api/codals'),
        api<{ items: UserProgress[] }>('/api/progress')
      ]);
      const data = {
        codals: codalsRes.items,
        progress: progressRes.items,
        exportedAt: new Date().toISOString(),
        version: '1.0.0'
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `barmaster-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('Data exported successfully', { id: 'export' });
    } catch (error) {
      toast.error('Export failed', { id: 'export' });
    }
  };
  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (!json.codals && !json.progress) {
          throw new Error('Invalid backup format');
        }
        await api('/api/import', {
          method: 'POST',
          body: JSON.stringify(json)
        });
        toast.success('Import successful!', {
          description: 'Your library and progress have been updated.'
        });
        e.target.value = '';
      } catch (error) {
        toast.error('Import failed', {
          description: error instanceof Error ? error.message : 'Invalid JSON file'
        });
      } finally {
        setImporting(false);
      }
    };
    reader.readAsText(file);
  };
  const handleReset = async () => {
    if (!confirm('Are you absolutely sure? This will delete all your custom provisions and SRS study history. This cannot be undone.')) {
      return;
    }
    setResetting(true);
    try {
      const res = await api<{ deleted: number }>('/api/danger/reset', { method: 'DELETE' });
      toast.success('Application reset complete', {
        description: `Removed ${res.deleted} records from the database.`
      });
      setTimeout(() => window.location.reload(), 1500);
    } catch (error) {
      toast.error('Reset failed');
    } finally {
      setResetting(false);
    }
  };
  return (
    <AppLayout container>
      <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <header className="space-y-2">
          <h1 className="text-4xl font-serif font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground font-sans">
            Manage your local database, exports, and application preferences.
          </p>
        </header>
        <div className="grid gap-8">
          <section className="space-y-4">
            <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              Data Management
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-border/50 shadow-soft">
                <CardHeader>
                  <CardTitle className="text-lg">Export Library</CardTitle>
                  <CardDescription>
                    Download a full backup of your custom provisions and study progress.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={handleExport}
                    aria-label="Export database as JSON"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold gap-2"
                  >
                    <Download className="w-4 h-4" /> Export JSON
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-border/50 shadow-soft">
                <CardHeader>
                  <CardTitle className="text-lg">Import Data</CardTitle>
                  <CardDescription>
                    Restore your library from a previously exported backup file.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative group">
                    <Input
                      type="file"
                      accept=".json"
                      onChange={handleImport}
                      disabled={importing}
                      className="cursor-pointer opacity-0 absolute inset-0 z-10"
                      aria-label="Upload backup JSON file"
                    />
                    <Button
                      variant="outline"
                      className="w-full gap-2 border-dashed border-2 group-hover:border-primary/50 transition-colors"
                      disabled={importing}
                    >
                      {importing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                      {importing ? 'Importing...' : 'Select Backup File'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
          <section className="space-y-4">
            <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-destructive" />
              Danger Zone
            </h2>
            <Card className="border-destructive/20 bg-destructive/5">
              <CardContent className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center md:text-left">
                  <p className="font-bold text-destructive">Reset Application Data</p>
                  <p className="text-sm text-muted-foreground">
                    This will permanently delete all custom codals and your SRS progress history.
                  </p>
                </div>
                <Button
                  variant="destructive"
                  onClick={handleReset}
                  disabled={resetting}
                  className="font-bold px-8"
                >
                  {resetting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Clear All'}
                </Button>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </AppLayout>
  );
}