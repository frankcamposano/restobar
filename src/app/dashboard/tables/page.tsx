'use client';

import { orders as allOrders } from '@/lib/data';
import { Order, Table } from '@/lib/types';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  DollarSign,
  PlusCircle,
  Users,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

const TOTAL_TABLES = 20;

const tableStatusStyles: Record<Table['status'], string> = {
  available: 'bg-green-100 border-green-300 hover:bg-green-200 text-green-800',
  occupied:
    'bg-yellow-100 border-yellow-300 hover:bg-yellow-200 text-yellow-800',
  'needs-attention':
    'bg-red-100 border-red-300 hover:bg-red-200 text-red-800 animate-pulse',
};

const statusTranslations: Record<Table['status'], string> = {
  available: 'Disponible',
  occupied: 'Ocupada',
  'needs-attention': 'Requiere Atención',
};

const statusIcons: Record<Table['status'], React.ReactNode> = {
  available: <Check className="h-5 w-5" />,
  occupied: <Users className="h-5 w-5" />,
  'needs-attention': <AlertCircle className="h-5 w-5" />,
};

export default function TablesPage() {
  const [orders, setOrders] = useState<Order[]>(allOrders);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tables: Table[] = useMemo(() => {
    const tableData: Table[] = [];
    for (let i = 1; i <= TOTAL_TABLES; i++) {
      const orderForTable = orders.find(
        (o) =>
          o.tableNumber === i && (o.status === 'new' || o.status === 'in-progress')
      );
      let status: Table['status'] = 'available';
      if (orderForTable) {
        const orderAgeMinutes =
          (new Date().getTime() - orderForTable.timestamp.getTime()) /
          (1000 * 60);
        if (orderForTable.status === 'new' && orderAgeMinutes > 10) {
          status = 'needs-attention';
        } else {
          status = 'occupied';
        }
      }

      tableData.push({
        id: i,
        number: i,
        status: status,
        orderId: orderForTable?.id,
      });
    }
    return tableData;
  }, [orders]);

  const selectedOrder = useMemo(() => {
    if (!selectedTable || !selectedTable.orderId) return null;
    return orders.find((o) => o.id === selectedTable.orderId) ?? null;
  }, [selectedTable, orders]);

  const handleTableClick = (table: Table) => {
    if (table.status === 'occupied' || table.status === 'needs-attention') {
      setSelectedTable(table);
      setIsModalOpen(true);
    }
  };

  const handleFreeTable = (tableNumber: number) => {
    // In a real app, this would update the order status to 'paid' or similar via an API call
    setOrders((currentOrders) => {
      return currentOrders.map((o) =>
        o.tableNumber === tableNumber ? { ...o, status: 'paid' } : o
      );
    });
    setIsModalOpen(false);
    setSelectedTable(null);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTable(null);
  };


  return (
    <div>
      <h1 className="text-3xl font-headline font-bold mb-4">Gestión de Mesas</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {tables.map((table) => (
          <Card
            key={table.id}
            className={`cursor-pointer transition-colors ${
              tableStatusStyles[table.status]
            }`}
            onClick={() => handleTableClick(table)}
          >
            <CardHeader className="flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl">Mesa {table.number}</CardTitle>
              {statusIcons[table.status]}
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium capitalize">
                {statusTranslations[table.status]}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isModalOpen} onOpenChange={handleCloseModal}>
        <DialogContent className="sm:max-w-[525px]">
          {selectedTable && selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">
                  Detalles de la Mesa {selectedTable.number}
                </DialogTitle>
                <DialogDescription>
                  Pedido #{selectedOrder.id.split('-')[1]} - Hecho a las{' '}
                  {selectedOrder.timestamp.toLocaleTimeString('es-ES', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </DialogDescription>
              </DialogHeader>
              <div className="py-4 max-h-[40vh] overflow-y-auto pr-2">
                <ul className="space-y-3">
                  {selectedOrder.items.map((item) => (
                    <li key={item.id} className="flex items-center gap-4">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        width={50}
                        height={50}
                        className="rounded-md object-cover"
                        data-ai-hint="food dish"
                      />
                      <div className="flex-grow">
                        <p className="font-semibold">
                          {item.quantity} x {item.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ${item.price.toFixed(2)} c/u
                        </p>
                      </div>
                      <p className="font-medium">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <Separator />
              <div className="flex justify-between items-center font-bold text-xl">
                <span>Total:</span>
                <span>${selectedOrder.total.toFixed(2)}</span>
              </div>
              <DialogFooter className="sm:justify-between gap-2 mt-4">
                <Button variant="ghost" onClick={handleCloseModal}>
                    Cerrar
                </Button>
                <div className="flex gap-2">
                 <Button
                  variant="secondary"
                  asChild
                  onClick={() => setIsModalOpen(false)}
                >
                  <Link href="/menu">
                    <PlusCircle />
                    Añadir Plato
                  </Link>
                </Button>
                <Button onClick={() => handleFreeTable(selectedTable.number)}>
                  <CheckCircle2 />
                  Liberar Mesa
                </Button>
                </div>
              </DialogFooter>
            </>
          )}
           {!selectedOrder && selectedTable && (
              <>
                 <DialogHeader>
                    <DialogTitle className="font-headline text-2xl">Mesa {selectedTable.number}</DialogTitle>
                    <DialogDescription>Esta mesa requiere atención pero no tiene un pedido activo.</DialogDescription>
                 </DialogHeader>
                 <div className='py-4 text-center'>
                    <p>Posibles acciones: limpiar mesa, prepararla para nuevos clientes, etc.</p>
                 </div>
                 <DialogFooter>
                    <Button onClick={() => alert("Simulando limpieza de mesa...")}>Marcar como Limpia</Button>
                 </DialogFooter>
              </>
           )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
