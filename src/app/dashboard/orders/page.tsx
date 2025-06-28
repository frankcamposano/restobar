'use client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { orders } from '@/lib/data';
import { Order } from '@/lib/types';
import { Check, Clock, Utensils } from 'lucide-react';
import Image from 'next/image';

const statusMap = {
  new: { label: 'Nuevo', color: 'bg-blue-500', icon: <Utensils className="h-4 w-4" /> },
  'in-progress': { label: 'En Progreso', color: 'bg-yellow-500', icon: <Clock className="h-4 w-4" /> },
  completed: { label: 'Completado', color: 'bg-green-500', icon: <Check className="h-4 w-4" /> },
  paid: { label: 'Pagado', color: 'bg-gray-500', icon: <Check className="h-4 w-4" /> },
};


const OrderCard = ({ order }: { order: Order }) => (
  <Card>
    <CardHeader>
      <CardTitle className="flex justify-between items-center">
        <span>Mesa {order.tableNumber} - Pedido #{order.id.split('-')[1]}</span>
        <Badge className={`${statusMap[order.status].color} text-white`}>{statusMap[order.status].label}</Badge>
      </CardTitle>
      <CardDescription>
        {order.timestamp.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
      </CardDescription>
    </CardHeader>
    <CardContent>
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
    <CardFooter className="flex gap-2">
      {order.status === 'new' && <Button className="w-full">Marcar como "En Progreso"</Button>}
      {order.status === 'in-progress' && <Button className="w-full">Marcar como "Completado"</Button>}
      {order.status === 'completed' && <Button className="w-full" variant="secondary">Procesar Pago</Button>}
    </CardFooter>
  </Card>
);

export default function OrdersPage() {
  const newOrders = orders.filter(o => o.status === 'new');
  const inProgressOrders = orders.filter(o => o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'paid');

  return (
    <div>
      <h1 className="text-3xl font-headline font-bold mb-4">Gestión de Pedidos</h1>
      <Tabs defaultValue="new">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="new">Nuevos ({newOrders.length})</TabsTrigger>
          <TabsTrigger value="in-progress">En Progreso ({inProgressOrders.length})</TabsTrigger>
          <TabsTrigger value="completed">Completados ({completedOrders.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="new">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {newOrders.map(order => <OrderCard key={order.id} order={order} />)}
            {newOrders.length === 0 && <p className="col-span-full text-center text-muted-foreground mt-8">No hay pedidos nuevos.</p>}
          </div>
        </TabsContent>
        <TabsContent value="in-progress">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {inProgressOrders.map(order => <OrderCard key={order.id} order={order} />)}
            {inProgressOrders.length === 0 && <p className="col-span-full text-center text-muted-foreground mt-8">No hay pedidos en progreso.</p>}
          </div>
        </TabsContent>
        <TabsContent value="completed">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {completedOrders.map(order => <OrderCard key={order.id} order={order} />)}
            {completedOrders.length === 0 && <p className="col-span-full text-center text-muted-foreground mt-8">No hay pedidos completados.</p>}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
