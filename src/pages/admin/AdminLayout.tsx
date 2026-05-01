import React, { useEffect } from "react";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarFooter
} from "@/components/ui/sidebar";
import { LayoutDashboard, Users, Calendar, Heart, Settings, LogOut, Home, ShieldCheck, Landmark } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
export function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('curuca_admin_token');
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [navigate]);
  const handleLogout = () => {
    localStorage.removeItem('curuca_admin_token');
    navigate('/');
  };
  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
    { icon: Users, label: "Membros", path: "/admin/membros" },
    { icon: ShieldCheck, label: "Ministérios", path: "/admin/ministerios" },
    { icon: Landmark, label: "Financeiro", path: "/admin/financas" },
    { icon: Calendar, label: "Agenda", path: "/admin/agenda" },
    { icon: Heart, label: "Oração", path: "/admin/oracao" },
  ];
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="p-4 flex flex-row items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-secondary font-bold">C</div>
          <span className="font-bold text-primary truncate">Admin Curuça</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Menu Principal</SidebarGroupLabel>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.path}>
                    <Link to={item.path}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup className="mt-auto">
            <SidebarMenu>
               <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/">
                    <Home />
                    <span>Voltar ao Site</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="p-4">
          <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={handleLogout}>
            <LogOut className="w-4 h-4" />
            <span>Sair</span>
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="h-16 border-b flex items-center justify-between px-6 bg-white dark:bg-black sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h2 className="font-semibold text-lg">Painel Administrativo</h2>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle className="static" />
          </div>
        </header>
        <div className="bg-slate-50 dark:bg-zinc-950 flex-grow min-h-[calc(100vh-64px)]">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}