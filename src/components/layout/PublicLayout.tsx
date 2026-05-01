import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Cross } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
export function PublicLayout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-full">
              <Cross className="w-5 h-5 text-secondary" />
            </div>
            <span className={cn("font-bold text-xl", isScrolled ? "text-primary" : "text-white")}>
              Curuçá
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {['Início', 'Ministérios', 'Agenda', 'Oração'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className={cn(
                "text-sm font-medium hover:text-secondary transition-colors",
                isScrolled ? "text-primary" : "text-white"
              )}>
                {item}
              </a>
            ))}
            <Button asChild variant={isScrolled ? "default" : "secondary"}>
              <Link to="/admin">Entrar</Link>
            </Button>
          </nav>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className={cn("w-6 h-6", isScrolled ? "text-primary" : "text-white")} />}
          </button>
        </div>
      </header>
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Comunidade Curuçá</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Um lugar de acolhimento, esperança e fé. Junte-se a nós em nossa jornada espiritual.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-secondary">Links Úteis</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-white transition-colors">Nossa História</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Como Chegar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-secondary">Contatos</h4>
              <p className="text-sm text-muted-foreground">Rua Exemplo, 123 - Curuça</p>
              <p className="text-sm text-muted-foreground">contato@curuca.com</p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Comunidade Adventista do Curuçá. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}