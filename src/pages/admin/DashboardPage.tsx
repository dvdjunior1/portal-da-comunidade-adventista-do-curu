import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Heart, Calendar, ArrowUpRight, TrendingUp } from 'lucide-react';
import { DashboardStats } from '@shared/types';
import { Skeleton } from '@/components/ui/skeleton';
export function DashboardPage() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ['admin-stats'],
    queryFn: () => api('/api/stats')
  });
  if (isLoading) {
    return (
      <div className="p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
        <Skeleton className="h-[400px] w-full rounded-xl" />
      </div>
    );
  }
  const cards = [
    { title: "Total de Membros", value: stats?.totalMembers ?? 0, icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Pedidos Pendentes", value: stats?.pendingPrayers ?? 0, icon: Heart, color: "text-red-600", bg: "bg-red-100" },
    { title: "Eventos Agendados", value: stats?.upcomingEvents ?? 0, icon: Calendar, color: "text-amber-600", bg: "bg-amber-100" },
  ];
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-foreground">Visão Geral</h1>
          <p className="text-muted-foreground">Bem-vindo ao painel da Comunidade Curuça.</p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Card key={card.title} className="border-none shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`${card.bg} p-3 rounded-xl`}>
                    <card.icon className={`w-6 h-6 ${card.color}`} />
                  </div>
                  <span className="text-xs font-medium text-green-600 flex items-center bg-green-50 px-2 py-1 rounded-full">
                    <TrendingUp className="w-3 h-3 mr-1" /> Ativo
                  </span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{card.title}</p>
                  <h3 className="text-4xl font-bold mt-1">{card.value}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Atividades Recentes</CardTitle>
              <Button variant="ghost" size="sm">Ver tudo <ArrowUpRight className="ml-2 w-4 h-4" /></Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 rounded-lg border-l-4 border-secondary bg-muted/30">
                  <div className="bg-secondary/20 p-2 rounded-full"><Users className="w-4 h-4 text-secondary" /></div>
                  <div>
                    <p className="text-sm font-semibold">Novo membro cadastrado</p>
                    <p className="text-xs text-muted-foreground">Pastor Responsável foi adicionado</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 rounded-lg border-l-4 border-primary bg-muted/30">
                  <div className="bg-primary/20 p-2 rounded-full"><Calendar className="w-4 h-4 text-primary" /></div>
                  <div>
                    <p className="text-sm font-semibold">Culto agendado</p>
                    <p className="text-xs text-muted-foreground">Próximo Culto de Adoração</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-primary text-white border-none overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10"><Heart className="w-32 h-32" /></div>
            <CardHeader>
              <CardTitle className="text-secondary">Próximos Passos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 relative z-10">
              <p className="text-slate-300">Complete o perfil dos membros para ter relatórios mais precisos sobre a saúde da comunidade.</p>
              <Button variant="secondary" className="w-full">Gerenciar Membros</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}