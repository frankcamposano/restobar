'use client';

import { menuItems } from '@/lib/data';
import { OrderItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Search, ShoppingCart, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useState, useMemo } from 'react';

export default function DigitalMenuPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const filteredMenuItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch && item.isAvailable;
    });
  }, [searchTerm, category]);

  const addToCart = (item: OrderItem) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };
  
  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(itemId);
      return;
    }
    setCart(prevCart => prevCart.map(item => (item.id === itemId ? { ...item, quantity } : item)));
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  }, [cart]);

  return (
    <div className="min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <h1 className="text-5xl font-headline font-bold text-primary">Nuestro Menú</h1>
        <p className="mt-2 text-lg text-muted-foreground">Sabores que cuentan una historia.</p>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-card rounded-lg shadow-sm">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar un plato..."
              className="pl-10"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Filtrar por categoría" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">Todas las categorías</SelectItem>
              <SelectItem value="Appetizer">Entrantes</SelectItem>
              <SelectItem value="Main Course">Platos Principales</SelectItem>
              <SelectItem value="Dessert">Postres</SelectItem>
              <SelectItem value="Beverage">Bebidas</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMenuItems.map(item => (
            <Card key={item.id} className="flex flex-col">
              <CardHeader>
                <div className="aspect-video relative rounded-t-lg overflow-hidden">
                   <Image src={item.imageUrl} alt={item.name} layout="fill" objectFit="cover" data-ai-hint="food dish" />
                </div>
                <CardTitle className="font-headline pt-4">{item.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <p className="text-xl font-bold text-primary">${item.price.toFixed(2)}</p>
                <Button onClick={() => addToCart(item as OrderItem)}>Añadir al pedido</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
      
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetTrigger asChild>
          <Button
            size="icon"
            className="fixed bottom-8 right-8 rounded-full h-16 w-16 shadow-lg"
            aria-label="Ver carrito"
          >
            <ShoppingCart className="h-8 w-8" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="font-headline text-2xl">Tu Pedido</SheetTitle>
            <SheetDescription>Revisa los artículos de tu pedido antes de confirmar.</SheetDescription>
          </SheetHeader>
          <div className="py-4 space-y-4">
            {cart.length > 0 ? (
              cart.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                  <Image src={item.imageUrl} alt={item.name} width={64} height={64} className="rounded-md" data-ai-hint="food dish" />
                  <div className="flex-grow">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                      <span>{item.quantity}</span>
                      <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))
            ) : (
              <p>Tu carrito está vacío.</p>
            )}
          </div>
          <SheetFooter className="mt-auto">
            <div className="w-full space-y-4">
              <div className="flex justify-between text-xl font-bold">
                <span>Total:</span>
                <span>${cartTotal}</span>
              </div>
              <Button className="w-full" size="lg" disabled={cart.length === 0}>Realizar Pedido</Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
