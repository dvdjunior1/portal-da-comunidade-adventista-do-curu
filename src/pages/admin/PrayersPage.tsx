import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PrayerRequest } from '@shared/types';
import { Heart, Trash2, CheckCircle, Clock, Quote } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { toast } from 'sonner';
export default function PrayersPage() {
  const queryClient = useQueryClient();
  const { data: prayers, isLoading } = useQuery<{ items: PrayerRequest[] }>({
    queryKey: ['prayers'],
    queryFn: () => api('/api/prayers')
  });
  const toggleMutation = useMutation({
    mutationFn: (id: string) => api(`/api/prayers/${id}/toggle`, { method: 'PATCH' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['prayers'] });
      toast.success("Status atualizado");
    }
  });
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api(`/api/prayers/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['prayers'] });
      toast.success("Pedido removido");
    }
  });
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Pedidos de Oração</h1>
          <p className="text-muted-foreground">Moderando as intercessões da comunidade.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {isLoading ? (
            <div className="col-span-full py-20 text-center">Carregando pedidos...</div>
          ) : prayers?.items.length === 0 ? (
            <div className="col-span-full py-20 text-center border-2 border-dashed rounded-xl text-muted-foreground">
              Nenhum pedido de oração recebido.
            </div>
          ) : prayers?.items.sort((a, b) => b.createdAt - a.createdAt).map(prayer => (
            <Card key={prayer.id} className={`border-l-4 ${prayer.isPrayedFor ? 'border-green-500' : 'border-amber-400'} shadow-sm`}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Heart className={`w-4 h-4 ${prayer.isPrayedFor ? 'fill-green-500 text-green-500' : 'text-amber-400'}`} />
                    {prayer.requesterName}
                  </CardTitle>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {formatDistanceToNow(prayer.createdAt, { addSuffix: true, locale: ptBR })}
                  </div>
                </div>
                <Badge variant={prayer.isPrayedFor ? 'default' : 'outline'} className={prayer.isPrayedFor ? 'bg-green-100 text-green-800' : 'bg-amber-50 text-amber-700'}>
                  {prayer.isPrayedFor ? 'Orado' : 'Pendente'}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative p-4 bg-muted/30 rounded-xl italic text-foreground/80 leading-relaxed">
                  <Quote className="absolute -top-2 -left-2 w-6 h-6 text-primary/10 rotate-180" />
                  "{prayer.request}"
                </div>
                <div className="flex gap-2 justify-end pt-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="gap-2"
                    onClick={() => toggleMutation.mutate(prayer.id)}
                  >
                    <CheckCircle className="w-4 h-4" /> 
                    {prayer.isPrayedFor ? 'Marcar como Pendente' : 'Marcar como Orado'}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-destructive hover:bg-destructive/10"
                    onClick={() => {
                      if (confirm("Excluir este pedido?")) deleteMutation.mutate(prayer.id);
                    }}
                  >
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