import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Heart, Calendar, ArrowUpRight, TrendingUp } from 'lucide-react';
import { DashboardStats } from '@shared/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from 'react-router-dom';
export function DashboardPage() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ['admin-stats'],
    queryFn: () => api('/api/stats')
  });
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-32 rounded-xl" />)}
          </div>
          <Skeleton className="h-[400px] w-full rounded-xl" />
        </div>
      </div>
    );
  }
  const cards = [
    { title: "Total de Membros", value: stats?.totalMembers ?? 0, icon: Users, color: "text-blue-600", bg: "bg-blue-100", path: "/admin/membros" },
    { title: "Pedidos Pendentes", value: stats?.pendingPrayers ?? 0, icon: Heart, color: "text-red-600", bg: "bg-red-100", path: "/admin/oracao" },
    { title: "Eventos Agendados", value: stats?.upcomingEvents ?? 0, icon: Calendar, color: "text-amber-600", bg: "bg-amber-100", path: "/admin/agenda" },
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
            <Card key={card.title} className="border-none shadow-sm group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`${card.bg} p-3 rounded-xl`}>
                    <card.icon className={`w-6 h-6 ${card.color}`} />
                  </div>
                  <Button variant="ghost" size="sm" asChild className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link to={card.path}>Gerenciar</Link>
                  </Button>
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
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/membros">
                  Ver tudo <ArrowUpRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 rounded-lg border-l-4 border-secondary bg-muted/30">
                  <div className="bg-secondary/20 p-2 rounded-full"><Users className="w-4 h-4 text-secondary" /></div>
                  <div>
                    <p className="text-sm font-semibold">Base de dados sincronizada</p>
                    <p className="text-xs text-muted-foreground">Sistema atualizado com {stats?.totalMembers} membros.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 rounded-lg border-l-4 border-primary bg-muted/30">
                  <div className="bg-primary/20 p-2 rounded-full"><Calendar className="w-4 h-4 text-primary" /></div>
                  <div>
                    <p className="text-sm font-semibold">Calendário ativo</p>
                    <p className="text-xs text-muted-foreground">{stats?.upcomingEvents} eventos públicos em vigor.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-primary text-white border-none overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10"><Heart className="w-32 h-32" /></div>
            <CardHeader>
              <CardTitle className="text-secondary">Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 relative z-10">
              <p className="text-slate-300">Garanta que todos os pedidos de oração sejam visualizados pela liderança.</p>
              <Button variant="secondary" className="w-full" asChild>
                <Link to="/admin/oracao">Gerenciar Orações</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}