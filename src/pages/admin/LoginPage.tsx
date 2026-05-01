import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Cross, Lock, User, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      localStorage.setItem('curuca_admin_token', 'mock_token_' + Date.now());
      toast.success("Login realizado com sucesso!");
      navigate('/admin');
      setLoading(false);
    }, 1000);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-zinc-950 px-4">
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
        <Button variant="ghost" className="mb-8 gap-2 self-start md:self-center" onClick={() => navigate('/')}>
          <ArrowLeft className="w-4 h-4" /> Voltar ao site público
        </Button>
        <Card className="w-full max-w-md shadow-xl border-none">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-primary p-3 rounded-2xl">
                <Cross className="w-8 h-8 text-secondary" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight">Portal Admin</CardTitle>
            <CardDescription>
              Acesse o painel da liderança Curuça
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Usuário</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="username" placeholder="lideranca_curuca" defaultValue="admin" required className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="password" type="password" defaultValue="curuca2025" required className="pl-10" />
                </div>
              </div>
              <Button type="submit" className="w-full h-11 text-lg font-semibold" disabled={loading}>
                {loading ? "Autenticando..." : "Entrar no Painel"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col text-center border-t py-6 bg-muted/20">
            <p className="text-xs text-muted-foreground">
              Acesso restrito a administradores autorizados.
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}