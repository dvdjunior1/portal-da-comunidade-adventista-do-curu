import React from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Heart, Calendar, Users, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { ChurchEvent, Member, Ministry } from '@shared/types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
export function HomePage() {
  const { data: events } = useQuery<{ items: ChurchEvent[] }>({
    queryKey: ['public-events'],
    queryFn: () => api('/api/events?public=true')
  });
  const { data: ministries } = useQuery<{ items: Ministry[] }>({
    queryKey: ['ministries'],
    queryFn: () => api('/api/ministries')
  });
  const prayerMutation = useMutation({
    mutationFn: (data: { requesterName: string; request: string }) => api('/api/prayers', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    onSuccess: () => {
      toast.success("Pedido enviado! Estaremos orando por você.");
    }
  });
  const handlePrayerSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    prayerMutation.mutate({
      requesterName: formData.get('name') as string,
      request: formData.get('message') as string
    });
    (e.target as HTMLFormElement).reset();
  };
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
              Sua <span className="text-secondary">Família</span> em Curuçá
            </h1>
            <p className="text-lg md:text-xl text-slate-300">
              Um lugar onde a fé encontra o acolhimento. Venha viver momentos de adoração e comunidade conosco.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90">
                Ver Agenda
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Nossa Missão
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Events Section */}
      <section id="agenda" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold flex items-center gap-2">
                <Calendar className="text-secondary" /> Próximos Encontros
              </h2>
              <p className="text-muted-foreground mt-2">Junte-se a nós em nossas atividades semanais.</p>
            </div>
            <Button variant="ghost" className="hidden md:flex gap-2">Ver tudo <ArrowRight className="w-4 h-4" /></Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events?.items.map(event => (
              <Card key={event.id} className="group hover:shadow-lg transition-all border-none bg-muted/50">
                <CardHeader>
                  <div className="text-xs font-semibold text-secondary mb-2 uppercase tracking-wider">
                    {event.type}
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">{event.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
                  <div className="flex items-center gap-4 text-xs font-medium text-primary/70">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> 
                      {event.date ? format(new Date(event.date), "dd 'de' MMMM", { locale: ptBR }) : 'A definir'}
                    </span>
                    <span>{event.location}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Ministries Section */}
      <section id="ministérios" className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Nossos Ministérios</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">Maneiras de servir e ser servido através dos talentos que Deus nos deu.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ministries?.items.map(min => (
            <div key={min.id} className="text-center p-6 border border-white/10 rounded-2xl hover:bg-white/5 transition-colors">
              <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-bold mb-2">{min.name}</h3>
              <p className="text-sm text-slate-400">{min.description}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Prayer Section */}
      <section id="oração" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold mb-6">
              <Heart className="w-3 h-3" /> PRECISA DE ORAÇÃO?
            </div>
            <h2 className="text-4xl font-bold mb-6">Nós queremos interceder por você.</h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Não importa o que você está passando, saiba que não está sozinho. Deixe seu pedido e nossa equipe de intercessão estará orando por suas necessidades.
            </p>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/30">
              <div className="bg-primary p-3 rounded-full"><MessageSquare className="w-6 h-6 text-secondary" /></div>
              <div>
                <p className="font-bold">Privacidade garantida</p>
                <p className="text-sm text-muted-foreground">Seus dados são tratados com carinho e respeito.</p>
              </div>
            </div>
          </div>
          <Card className="shadow-2xl border-none">
            <CardHeader className="bg-primary text-white rounded-t-xl">
              <CardTitle>Formulário de Oração</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handlePrayerSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Seu Nome</Label>
                  <Input id="name" name="name" placeholder="Como podemos te chamar?" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Seu Pedido</Label>
                  <Textarea id="message" name="message" placeholder="Compartilhe seu coração conosco..." className="min-h-[120px]" required />
                </div>
                <Button type="submit" className="w-full h-12 text-lg" disabled={prayerMutation.isPending}>
                  {prayerMutation.isPending ? "Enviando..." : "Enviar Pedido de Oração"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}