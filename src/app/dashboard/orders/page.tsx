'use client';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useOrders } from '@/context/OrderContext';
import { Order } from '@/lib/types';
import { Check, Info, NotebookPen, Utensils } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const statusMap = {
  new: { label: 'Nuevo', color: 'bg-blue-500' },
  'in-progress': { label: 'En Progreso', color: 'bg-yellow-500' },
  completed: { label: 'Completado', color: 'bg-green-500' },
  paid: { label: 'Pagado', color: 'bg-gray-500' },
};

const OrderCard = ({ order }: { order: Order }) => (
  <Card className="flex flex-col">
    <CardHeader>
      <CardTitle className="flex justify-between items-center">
        <span>Mesa {order.tableNumber} - Pedido #{order.id.split('-')[1]}</span>
        <Badge className={`${statusMap[order.status].color} text-white`}>{statusMap[order.status].label}</Badge>
      </CardTitle>
      <CardDescription>
        {order.timestamp.toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' })}
      </CardDescription>
    </CardHeader>
    <CardContent className="flex-grow">
      <ul className="space-y-2">
        {order.items.map(item => (
          <li key={item.id} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image src={item.imageUrl} alt={item.name} width={40} height={40} className="rounded-sm" data-ai-hint="food dish" />
              <span>{item.quantity} x {item.name}</span>
            </div>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <Separator className="my-4" />
      <div className="flex justify-between font-bold text-lg">
        <span>Total:</span>
        <span>${order.total.toFixed(2)}</span>
      </div>
    </CardContent>
    <CardFooter className="flex-col items-start gap-2 pt-4 border-t">
      {order.status === 'paid' || order.status === 'completed' ? (
        <div className='flex items-center text-sm text-muted-foreground'>
          <Check className="h-4 w-4 mr-2 text-green-500" />
          <span>Pedido completado y pagado.</span>
        </div>
      ) : (
        <div className='flex items-center text-sm text-muted-foreground'>
          <Utensils className="h-4 w-4 mr-2 text-yellow-500" />
          <span>Este pedido está actualmente en curso.</span>
        </div>
      )}
      {order.notes && (
        <div className="text-sm text-muted-foreground pt-2 border-t w-full mt-2">
          <p className="font-semibold flex items-center gap-1"><NotebookPen className="w-4 h-4" />Notas:</p>
          <p className="pl-1 text-xs">{order.notes}</p>
        </div>
      )}
    </CardFooter>
  </Card>
);

export default function OrdersPage() {
  const { orders } = useOrders();
  
  const activeOrders = orders.filter(o => o.status === 'new' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'paid');

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-headline font-bold">Gestión de Pedidos</h1>
      </div>

       <Alert className="mb-6 bg-blue-50 border-blue-200 text-blue-800">
        <Info className="h-4 w-4 !text-blue-700" />
        <AlertTitle>¿Buscas gestionar las mesas o crear un nuevo pedido?</AlertTitle>
        <AlertDescription>
          Para una vista interactiva de las mesas y para tomar nuevos pedidos, dirígete a la sección <Link href="/dashboard/tables" className="font-bold hover:underline">Gestión de Mesas</Link>.
        </AlertDescription>
      </Alert>
      
      <div className="space-y-8">
        <Card>
          <CardHeader>
              <CardTitle>Pedidos en Curso</CardTitle>
              <CardDescription>Pedidos que se están preparando o que acaban de ser tomados.</CardDescription>
          </CardHeader>
          <CardContent>
              {activeOrders.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                      {activeOrders.map(order => <OrderCard key={order.id} order={order} />)}
                  </div>
              ) : (
                  <p className="col-span-full text-center text-muted-foreground mt-8">No hay pedidos activos en este momento.</p>
              )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
              <CardTitle>Historial de Pedidos Completados</CardTitle>
              <CardDescription>Aquí se muestra el historial de todos los pedidos que ya han sido pagados.</CardDescription>
          </CardHeader>
          <CardContent>
              {completedOrders.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                      {completedOrders.map(order => <OrderCard key={order.id} order={order} />)}
                  </div>
              ) : (
                  <p className="col-span-full text-center text-muted-foreground mt-8">No hay pedidos completados en el historial.</p>
              )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
