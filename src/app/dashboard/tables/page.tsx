'use client';

import { useMenu } from '@/context/MenuContext';
import { Order, Table, OrderItem, MenuItem } from '@/lib/types';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  CreditCard,
  MinusCircle,
  NotebookPen,
  PlusCircle,
  Printer,
  Users,
  Utensils,
} from 'lucide-react';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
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
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { useOrders } from '@/context/OrderContext';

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
  const { orders, setOrders } = useOrders();
  const { menuItems: allMenuItems } = useMenu();
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);

  const [isViewOrderModalOpen, setIsViewOrderModalOpen] = useState(false);
  const [isNewOrderModalOpen, setIsNewOrderModalOpen] = useState(false);
  const [isAddItemsModalOpen, setIsAddItemsModalOpen] = useState(false);
  const [isPrecuentaModalOpen, setIsPrecuentaModalOpen] = useState(false);

  const [newOrderItems, setNewOrderItems] = useState<OrderItem[]>([]);
  const [newOrderNotes, setNewOrderNotes] = useState('');
  
  const [itemsToAdd, setItemsToAdd] = useState<OrderItem[]>([]);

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

  const newOrderTotal = useMemo(() => {
    return newOrderItems
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  }, [newOrderItems]);

  const itemsToAddTotal = useMemo(() => {
    return itemsToAdd
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  }, [itemsToAdd]);

  const updateNewOrderItemQuantity = (
    itemId: string,
    newQuantity: number
  ) => {
    setNewOrderItems(currentItems => {
        const existingItem = currentItems.find((item) => item.id === itemId);
        if (newQuantity < 1) {
            return currentItems.filter((item) => item.id !== itemId);
        }
        if (existingItem) {
            return currentItems.map((item) =>
            item.id === itemId ? { ...item, quantity: newQuantity } : item
            );
        }
        const menuItem = allMenuItems.find((item) => item.id === itemId);
        if (menuItem) {
            return [...currentItems, { ...menuItem, quantity: 1 }];
        }
        return currentItems;
    });
  };

  const updateItemsToAddQuantity = (
    itemId: string,
    newQuantity: number
  ) => {
    setItemsToAdd(currentItems => {
        const existingItem = currentItems.find((item) => item.id === itemId);
        if (newQuantity < 1) {
            return currentItems.filter((item) => item.id !== itemId);
        }
        if (existingItem) {
            return currentItems.map((item) =>
            item.id === itemId ? { ...item, quantity: newQuantity } : item
            );
        }
        const menuItem = allMenuItems.find((item) => item.id === itemId);
        if (menuItem) {
            return [...currentItems, { ...menuItem, quantity: 1 }];
        }
        return currentItems;
    });
  };

  const handleTableClick = (table: Table) => {
    setSelectedTable(table);
    if (table.status === 'occupied' || table.status === 'needs-attention') {
      setIsViewOrderModalOpen(true);
    } else if (table.status === 'available') {
      setIsNewOrderModalOpen(true);
    }
  };

  const handleMarkAsPaidAndFreeTable = () => {
    if (!selectedOrder) return;
    setOrders((currentOrders) =>
      currentOrders.map((o) =>
        o.id === selectedOrder.id ? { ...o, status: 'paid' } : o
      )
    );
    setIsViewOrderModalOpen(false);
    setIsPrecuentaModalOpen(false);
    setSelectedTable(null);
  };

  const handleCreateOrder = () => {
    if (!selectedTable || newOrderItems.length === 0) return;

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      tableNumber: selectedTable.number,
      items: newOrderItems,
      status: 'new',
      total: parseFloat(newOrderTotal),
      timestamp: new Date(),
      notes: newOrderNotes,
    };

    setOrders((currentOrders) => [...currentOrders, newOrder]);
    handleCloseNewOrderModal();
  };
  
  const handleConfirmAddItems = () => {
    if (!selectedOrder || itemsToAdd.length === 0) return;

    const updatedItems = [...selectedOrder.items];
    itemsToAdd.forEach(itemToAdd => {
      const existingItem = updatedItems.find(item => item.id === itemToAdd.id);
      if (existingItem) {
        existingItem.quantity += itemToAdd.quantity;
      } else {
        updatedItems.push(itemToAdd);
      }
    });

    const newTotal = updatedItems.reduce((total, item) => total + item.price * item.quantity, 0);

    setOrders(currentOrders =>
      currentOrders.map(o =>
        o.id === selectedOrder.id
          ? { ...o, items: updatedItems, total: newTotal, status: 'in-progress' }
          : o
      )
    );
    
    handleCloseAddItemsModal();
  };


  const handleCloseViewModal = () => {
    setIsViewOrderModalOpen(false);
    setSelectedTable(null);
  };

  const handleCloseNewOrderModal = () => {
    setIsNewOrderModalOpen(false);
    setSelectedTable(null);
    setNewOrderItems([]);
    setNewOrderNotes('');
  };
  
  const handleOpenAddItemsModal = () => {
    setIsViewOrderModalOpen(false);
    setItemsToAdd([]);
    setIsAddItemsModalOpen(true);
  };
  
  const handleCloseAddItemsModal = () => {
    setIsAddItemsModalOpen(false);
    setIsViewOrderModalOpen(true);
    setItemsToAdd([]);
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

      <Dialog open={isViewOrderModalOpen} onOpenChange={setIsViewOrderModalOpen}>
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
                {selectedOrder.notes && (
                  <div className="pt-4 mt-4 border-t">
                      <h4 className="font-semibold flex items-center gap-2 text-sm"><NotebookPen className="w-4 h-4" /> Notas del Pedido:</h4>
                      <p className="text-sm text-muted-foreground mt-1 pl-1 italic">"{selectedOrder.notes}"</p>
                  </div>
                )}
              </div>
              <Separator />
              <div className="flex justify-between items-center font-bold text-xl">
                <span>Total:</span>
                <span>${selectedOrder.total.toFixed(2)}</span>
              </div>
              <DialogFooter className="mt-4 flex flex-wrap gap-2 sm:justify-between">
                <div className="flex gap-2">
                    <Button variant="outline" onClick={handleOpenAddItemsModal}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Añadir
                    </Button>
                    <Button variant="secondary" onClick={() => setIsPrecuentaModalOpen(true)}>
                        <Printer className="mr-2 h-4 w-4" />
                        Precuenta
                    </Button>
                </div>
                <Button onClick={handleMarkAsPaidAndFreeTable} className='bg-green-600 hover:bg-green-700'>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Cobrar y Liberar
                </Button>
            </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
      
      <Dialog open={isNewOrderModalOpen} onOpenChange={handleCloseNewOrderModal}>
        <DialogContent className="sm:max-w-4xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">
              Nuevo Pedido para Mesa {selectedTable?.number}
            </DialogTitle>
            <DialogDescription>
              Añade platos, bebidas y notas al pedido.
            </DialogDescription>
          </DialogHeader>
          <div className="grid md:grid-cols-2 gap-6 flex-grow min-h-0">
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold flex items-center gap-2"><Utensils className="w-5 h-5"/> Menú</h3>
              <ScrollArea className="flex-grow pr-4 -mr-4 border-b md:border-b-0 md:border-r">
                <div className="space-y-4 pr-4">
                  {allMenuItems.filter(i => i.isAvailable).map(item => {
                    const itemInOrder = newOrderItems.find(oi => oi.id === item.id);
                    return (
                       <div key={item.id} className="flex items-center gap-4">
                         <Image src={item.imageUrl} alt={item.name} width={40} height={40} className="rounded-md object-cover" data-ai-hint="food dish" />
                         <div className="flex-grow">
                           <p className="font-medium">{item.name}</p>
                           <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                         </div>
                         <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateNewOrderItemQuantity(item.id, (itemInOrder?.quantity || 0) - 1)} disabled={!itemInOrder}>
                                <MinusCircle className="h-4 w-4" />
                            </Button>
                            <span className="w-4 text-center font-mono">{itemInOrder?.quantity || 0}</span>
                            <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateNewOrderItemQuantity(item.id, (itemInOrder?.quantity || 0) + 1)}>
                                <PlusCircle className="h-4 w-4" />
                            </Button>
                         </div>
                       </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </div>
            
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold flex items-center gap-2"><NotebookPen className="w-5 h-5"/> Resumen y Notas</h3>
              <div className="flex-grow flex flex-col justify-between border-l pl-6 -ml-6">
                <ScrollArea className="flex-grow pr-4 -mr-4">
                  <div className="space-y-4 pr-4">
                    {newOrderItems.length === 0 ? (
                        <div className="flex items-center justify-center h-full">
                          <p className="text-muted-foreground text-center py-8">El pedido está vacío.</p>
                        </div>
                    ) : (
                        <div className="space-y-2">
                          {newOrderItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center text-sm">
                              <span>{item.quantity} x {item.name}</span>
                              <span className="font-mono">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                    )}
                  </div>
                </ScrollArea>
                <div className="pt-4 mt-4 border-t space-y-2">
                  <Label htmlFor="order-notes">Notas del Pedido (opcional)</Label>
                  <Textarea id="order-notes" placeholder="Ej: sin cebolla, alergias, etc." value={newOrderNotes} onChange={e => setNewOrderNotes(e.target.value)} />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter className="mt-auto pt-4 border-t">
            <div className="w-full flex justify-between items-center">
                <div>
                  <span className="text-muted-foreground">Total: </span>
                  <span className="font-bold text-xl">${newOrderTotal}</span>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" onClick={handleCloseNewOrderModal}>Cancelar</Button>
                    <Button onClick={handleCreateOrder} disabled={newOrderItems.length === 0}>
                        <CheckCircle2 className="mr-2 h-4 w-4"/>
                        Crear Pedido
                    </Button>
                </div>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <Dialog open={isAddItemsModalOpen} onOpenChange={setIsAddItemsModalOpen}>
        <DialogContent className="sm:max-w-4xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">
              Añadir a Pedido - Mesa {selectedTable?.number}
            </DialogTitle>
            <DialogDescription>
              Añade más productos al pedido existente.
            </DialogDescription>
          </DialogHeader>
          <div className="grid md:grid-cols-2 gap-6 flex-grow min-h-0">
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold flex items-center gap-2"><Utensils className="w-5 h-5"/> Menú</h3>
              <ScrollArea className="flex-grow pr-4 -mr-4 border-b md:border-b-0 md:border-r">
                 <div className="space-y-4 pr-4">
                  {allMenuItems.filter(i => i.isAvailable).map(item => {
                    const itemInOrder = itemsToAdd.find(oi => oi.id === item.id);
                    return (
                       <div key={item.id} className="flex items-center gap-4">
                         <Image src={item.imageUrl} alt={item.name} width={40} height={40} className="rounded-md object-cover" data-ai-hint="food dish" />
                         <div className="flex-grow">
                           <p className="font-medium">{item.name}</p>
                           <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                         </div>
                         <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateItemsToAddQuantity(item.id, (itemInOrder?.quantity || 0) - 1)} disabled={!itemInOrder}>
                                <MinusCircle className="h-4 w-4" />
                            </Button>
                            <span className="w-4 text-center font-mono">{itemInOrder?.quantity || 0}</span>
                            <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateItemsToAddQuantity(item.id, (itemInOrder?.quantity || 0) + 1)}>
                                <PlusCircle className="h-4 w-4" />
                            </Button>
                         </div>
                       </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold">Resumen de Items a Añadir</h3>
               <ScrollArea className="flex-grow pr-4 -mr-4">
                  <div className="space-y-4 pr-4">
                    {itemsToAdd.length === 0 ? (
                        <div className="flex items-center justify-center h-full">
                          <p className="text-muted-foreground text-center py-8">Añade items del menú.</p>
                        </div>
                    ) : (
                        <div className="space-y-2">
                          {itemsToAdd.map(item => (
                            <div key={item.id} className="flex justify-between items-center text-sm">
                              <span>{item.quantity} x {item.name}</span>
                              <span className="font-mono">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                    )}
                  </div>
                </ScrollArea>
            </div>
          </div>
          <DialogFooter className="mt-auto pt-4 border-t">
            <div className="w-full flex justify-between items-center">
                <div>
                  <span className="text-muted-foreground">Total a añadir: </span>
                  <span className="font-bold text-xl">${itemsToAddTotal}</span>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" onClick={handleCloseAddItemsModal}>Cancelar</Button>
                    <Button onClick={handleConfirmAddItems} disabled={itemsToAdd.length === 0}>
                        <CheckCircle2 className="mr-2 h-4 w-4"/>
                        Añadir al Pedido
                    </Button>
                </div>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <Dialog open={isPrecuentaModalOpen} onOpenChange={setIsPrecuentaModalOpen}>
        <DialogContent className="sm:max-w-md">
           {selectedOrder && (
            <>
                <DialogHeader>
                    <DialogTitle className="font-headline flex items-center gap-2"><Printer className="w-5 h-5"/> Precuenta - Mesa {selectedTable?.number}</DialogTitle>
                    <DialogDescription>Resumen del pedido para el cliente.</DialogDescription>
                </DialogHeader>
                <div className="my-4 border rounded-lg p-4 bg-muted/50 font-mono text-sm">
                    <div className="text-center pb-2 mb-2 border-b">
                        <h4 className='font-bold text-base'>RestoAssist</h4>
                        <p className='text-xs'>Pedido #{selectedOrder.id.split('-')[1]}</p>
                        <p className='text-xs'>{selectedOrder.timestamp.toLocaleString('es-ES')}</p>
                    </div>
                    <div className="space-y-1">
                        {selectedOrder.items.map(item => (
                           <div key={item.id} className="flex">
                             <span className="flex-1 truncate pr-2">{item.name} (x{item.quantity})</span>
                             <span>${(item.price * item.quantity).toFixed(2)}</span>
                           </div>
                        ))}
                    </div>
                    <Separator className="my-2 bg-foreground/20" />
                     <div className="flex justify-between font-bold text-base">
                        <span>TOTAL:</span>
                        <span>${selectedOrder.total.toFixed(2)}</span>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" className="w-full" onClick={() => setIsPrecuentaModalOpen(false)}>Cerrar</Button>
                </DialogFooter>
            </>
           )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
