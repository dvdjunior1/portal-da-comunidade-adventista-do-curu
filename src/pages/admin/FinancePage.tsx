import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { FinancialTransaction } from '@shared/types';
import { Plus, Landmark, ArrowUpCircle, ArrowDownCircle, Trash2, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
export default function FinancePage() {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { data: transactions, isLoading } = useQuery<{ items: FinancialTransaction[] }>({
    queryKey: ['finances'],
    queryFn: () => api('/api/finance')
  });
  const addMutation = useMutation({
    mutationFn: (data: Partial<FinancialTransaction>) => api('/api/finance', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['finances'] });
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
      setIsDialogOpen(false);
      toast.success("Lançamento realizado");
    }
  });
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api(`/api/finance/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['finances'] });
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
      toast.success("Lançamento removido");
    }
  });
  const totals = transactions?.items.reduce((acc, curr) => {
    if (curr.type === 'income') acc.income += curr.amount;
    else acc.expense += curr.amount;
    return acc;
  }, { income: 0, expense: 0 }) || { income: 0, expense: 0 };
  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addMutation.mutate({
      description: formData.get('description') as string,
      amount: parseFloat(formData.get('amount') as string),
      type: formData.get('type') as any,
      category: formData.get('category') as string,
      date: new Date().toISOString()
    });
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Financeiro</h1>
            <p className="text-muted-foreground">Livro caixa e controle de entradas/saídas.</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" /> Novo Lançamento
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Registrar Lançamento</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAdd} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Input id="description" name="description" placeholder="Ex: Oferta Especial" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Valor (R$)</Label>
                    <Input id="amount" name="amount" type="number" step="0.01" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Tipo</Label>
                    <Select name="type" defaultValue="income">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="income">Entrada</SelectItem>
                        <SelectItem value="expense">Saída</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Categoria</Label>
                  <Input id="category" name="category" placeholder="Ex: Manutenção, Culto, etc" />
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={addMutation.isPending}>
                    {addMutation.isPending ? "Processando..." : "Confirmar Lançamento"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-none bg-emerald-50 dark:bg-emerald-950/20">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <ArrowUpCircle className="w-8 h-8 text-emerald-600" />
                <div>
                  <p className="text-sm font-medium text-emerald-600 uppercase tracking-wider">Entradas</p>
                  <h3 className="text-2xl font-bold">R$ {totals.income.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none bg-rose-50 dark:bg-rose-950/20">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <ArrowDownCircle className="w-8 h-8 text-rose-600" />
                <div>
                  <p className="text-sm font-medium text-rose-600 uppercase tracking-wider">Saídas</p>
                  <h3 className="text-2xl font-bold">R$ {totals.expense.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <Landmark className="w-8 h-8 text-secondary" />
                <div>
                  <p className="text-sm font-medium text-secondary uppercase tracking-wider">Saldo Atual</p>
                  <h3 className="text-2xl font-bold">R$ {(totals.income - totals.expense).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="border rounded-xl bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow><TableCell colSpan={5} className="text-center py-10">Carregando...</TableCell></TableRow>
              ) : transactions?.items.length === 0 ? (
                <TableRow><TableCell colSpan={5} className="text-center py-10 text-muted-foreground">Nenhuma transação registrada.</TableCell></TableRow>
              ) : transactions?.items.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(t => (
                <TableRow key={t.id}>
                  <TableCell className="text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(t.date), 'dd/MM/yyyy')}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{t.description}</TableCell>
                  <TableCell><Badge variant="outline">{t.category || 'Geral'}</Badge></TableCell>
                  <TableCell>
                    <span className={t.type === 'income' ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
                      {t.type === 'income' ? '+' : '-'} R$ {t.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => {
                      if (confirm("Remover este lançamento?")) deleteMutation.mutate(t.id);
                    }}>
                      <Trash2 className="w-4 h-4 text-muted-foreground" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}