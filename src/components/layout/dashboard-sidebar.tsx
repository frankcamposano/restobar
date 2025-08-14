'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  BarChart2,
  Bot,
  ClipboardList,
  Home,
  LayoutGrid,
  LogOut,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function DashboardSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname.startsWith(path) && (path !== '/dashboard' || pathname === '/dashboard');

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold font-headline text-sidebar-foreground">RestoAssist</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/dashboard') && pathname === '/dashboard'}
              tooltip={{ children: 'Panel de control' }}
            >
              <Link href="/dashboard">
                <BarChart2 />
                <span>Panel de control</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/dashboard/tables')}
              tooltip={{ children: 'Gestión de Mesas' }}
            >
              <Link href="/dashboard/tables">
                <LayoutGrid />
                <span>Mesas</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/dashboard/orders')}
              tooltip={{ children: 'Gestión de Pedidos' }}
            >
              <Link href="/dashboard/orders">
                <ClipboardList />
                <span>Pedidos</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/dashboard/menu-management')}
              tooltip={{ children: 'Gestión de Menú' }}
            >
              <Link href="/dashboard/menu-management">
                <Utensils />
                <span>Gestión de Menú</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/dashboard/ai-assistant')}
              tooltip={{ children: 'Asistente IA' }}
            >
              <Link href="/dashboard/ai-assistant">
                <Bot />
                <span>Asistente IA</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip={{ children: 'Volver al inicio' }}>
              <Link href="/">
                <Home />
                <span>Volver al inicio</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={{ children: 'Cerrar Sesión' }}>
              <LogOut />
              <span>Cerrar Sesión</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
