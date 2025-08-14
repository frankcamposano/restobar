'use client';

import { useMenu } from '@/context/MenuContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import Image from 'next/image';
import { useState, useMemo } from 'react';

export default function DigitalMenuPage() {
  const { menuItems } = useMenu();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');

  const filteredMenuItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch && item.isAvailable;
    });
  }, [searchTerm, category, menuItems]);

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
              <CardFooter className="flex justify-end items-center">
                <p className="text-xl font-bold text-primary">${item.price.toFixed(2)}</p>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
