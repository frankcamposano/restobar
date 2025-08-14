import { DashboardHeader } from '@/components/layout/dashboard-header';
import { DashboardSidebar } from '@/components/layout/dashboard-sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { MenuProvider } from '@/context/MenuContext';
import { OrderProvider } from '@/context/OrderContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <OrderProvider>
      <MenuProvider>
        <SidebarProvider>
          <div className="flex min-h-screen w-full flex-col bg-muted/40">
            <DashboardSidebar />
            <div className="flex flex-col transition-all sm:gap-4 sm:py-4 sm:pl-14 md:peer-data-[state=expanded]:pl-64">
              <DashboardHeader />
              <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
                {children}
              </main>
            </div>
          </div>
        </SidebarProvider>
      </MenuProvider>
    </OrderProvider>
  );
}
