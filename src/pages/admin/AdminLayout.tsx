import React from "react";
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
  SidebarGroupLabel
} from "@/components/ui/sidebar";
import { LayoutDashboard, Users, Calendar, Heart, Settings, LogOut, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
export function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
    { icon: Users, label: "Membros", path: "/admin/membros" },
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