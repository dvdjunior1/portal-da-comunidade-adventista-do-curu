import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Ministry, Member } from '@shared/types';
import { ShieldCheck, Pencil, Trash2, Users, Plus } from 'lucide-react';
import { toast } from 'sonner';
export default function MinistriesPage() {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMin, setEditingMin] = useState<Ministry | null>(null);
  const { data: ministries, isLoading } = useQuery<{ items: Ministry[] }>({
    queryKey: ['ministries'],
    queryFn: () => api('/api/ministries')
  });
  const { data: members } = useQuery<{ items: Member[] }>({
    queryKey: ['members'],
    queryFn: () => api('/api/members')
  });
  const saveMutation = useMutation({
    mutationFn: (data: Ministry) => {
      const isNew = !data.id;
      return api(`/api/ministries${isNew ? '' : `/${data.id}`}`, {
        method: isNew ? 'POST' : 'PUT',
        body: JSON.stringify(data)
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ministries'] });
      setIsDialogOpen(false);
      setEditingMin(null);
      toast.success("Ministério salvo");
    }
  });
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api(`/api/ministries/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ministries'] });
      toast.success("Ministério removido");
    }
  });
  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    saveMutation.mutate({
      id: editingMin?.id || '',
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      leaderId: formData.get('leaderId') as string,
    });
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Ministérios</h1>
            <p className="text-muted-foreground">Coordene os departamentos da igreja.</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) setEditingMin(null);
          }}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" /> Novo Ministério
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingMin ? 'Editar Ministério' : 'Criar Ministério'}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSave} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome do Ministério</Label>
                  <Input id="name" name="name" defaultValue={editingMin?.name} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="leaderId">Líder</Label>
                  <Select name="leaderId" defaultValue={editingMin?.leaderId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um líder" />
                    </SelectTrigger>
                    <SelectContent>
                      {members?.items.map(m => (
                        <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea id="description" name="description" defaultValue={editingMin?.description} rows={3} required />
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={saveMutation.isPending}>
                    {saveMutation.isPending ? "Salvando..." : "Salvar"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <div className="col-span-full py-12 text-center">Carregando ministérios...</div>
          ) : ministries?.items.map(min => (
            <Card key={min.id} className="border-none shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-lg font-bold">{min.name}</CardTitle>
                <ShieldCheck className="w-5 h-5 text-secondary" />
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-3">{min.description}</p>
                <div className="flex items-center gap-2 p-2 bg-muted rounded-lg text-xs">
                  <Users className="w-3 h-3" />
                  <span className="font-semibold text-primary">Líder:</span>
                  <span>{members?.items.find(m => m.id === min.leaderId)?.name || 'Não atribuído'}</span>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="ghost" size="sm" onClick={() => {
                    setEditingMin(min);
                    setIsDialogOpen(true);
                  }}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => {
                    if (confirm("Deseja excluir este ministério?")) deleteMutation.mutate(min.id);
                  }}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}