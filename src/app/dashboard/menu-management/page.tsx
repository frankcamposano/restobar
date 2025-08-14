
'use client';
import { generateDishDescription } from '@/ai/flows/generate-dish-descriptions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { useMenu } from '@/context/MenuContext';
import type { MenuItem } from '@/lib/types';
import { Loader2, PlusCircle, Sparkles, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

type NewDishState = Omit<MenuItem, 'id' | 'imageUrl' | 'isAvailable' | 'ingredients'> & {
  ingredients: string;
};

const initialNewDishState: NewDishState = {
  name: '',
  price: 0,
  category: 'Appetizer',
  description: '',
  ingredients: '',
};

export default function MenuManagementPage() {
  const { menuItems, setMenuItems } = useMenu();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [newDish, setNewDish] = useState<NewDishState>(initialNewDishState);

  const handleInputChange = (field: keyof NewDishState, value: string | number) => {
    setNewDish(prev => ({ ...prev, [field]: value }));
  };

  const handleCategoryChange = (value: MenuItem['category']) => {
    setNewDish(prev => ({ ...prev, category: value }));
  };

  const handleGenerateDescription = async () => {
    if (!newDish.name || !newDish.ingredients) return;
    setIsGenerating(true);
    try {
      const result = await generateDishDescription({
        dishName: newDish.name,
        ingredients: newDish.ingredients,
        cuisineStyle: 'Italiana', // Assuming a default style for now
      });
      setNewDish(prev => ({ ...prev, description: result.description }));
    } catch (error) {
      console.error("Error generating description:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDish.name || newDish.price <= 0) {
        // Basic validation
        alert("Por favor, rellena el nombre y un precio válido.");
        return;
    }

    const newMenuItem: MenuItem = {
        id: `menu-item-${Date.now()}`,
        ...newDish,
        price: Number(newDish.price),
        ingredients: newDish.ingredients.split(',').map(i => i.trim()),
        imageUrl: 'https://placehold.co/600x400.png',
        isAvailable: true,
    };

    setMenuItems(prev => [...prev, newMenuItem]);
    setIsDialogOpen(false);
    setNewDish(initialNewDishState);
  };
  
  const handleRemoveItem = (id: string) => {
    setMenuItems(current => current.filter(item => item.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-headline font-bold">Gestión de Menú</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setNewDish(initialNewDishState)}><PlusCircle className="mr-2 h-4 w-4" /> Añadir Plato</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
             <form onSubmit={handleSaveChanges}>
              <DialogHeader>
                <DialogTitle className="font-headline">Añadir Nuevo Plato</DialogTitle>
                <DialogDescription>Rellena los detalles del nuevo plato para añadirlo al menú.</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre del Plato</Label>
                  <Input id="name" value={newDish.name} onChange={e => handleInputChange('name', e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Precio</Label>
                  <Input id="price" type="number" step="0.01" value={newDish.price} onChange={e => handleInputChange('price', Number(e.target.value))} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="category">Categoría</Label>
                    <Select value={newDish.category} onValueChange={handleCategoryChange}>
                    <SelectTrigger id="category">
                        <SelectValue placeholder="Seleccionar categoría" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Appetizer">Entrante</SelectItem>
                        <SelectItem value="Main Course">Plato Principal</SelectItem>
                        <SelectItem value="Dessert">Postre</SelectItem>
                        <SelectItem value="Beverage">Bebida</SelectItem>
                    </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="ingredients">Ingredientes (separados por comas)</Label>
                    <Input id="ingredients" placeholder="Tomate, Queso, Albahaca..." value={newDish.ingredients} onChange={e => handleInputChange('ingredients', e.target.value)} />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Textarea id="description" value={newDish.description} onChange={e => handleInputChange('description', e.target.value)} className="min-h-[100px]" />
                </div>
                 <div className="md:col-span-2">
                    <Button variant="outline" size="sm" type="button" onClick={handleGenerateDescription} disabled={isGenerating}>
                    {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Generar con IA
                    </Button>
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>Cancelar</Button>
                <Button type="submit">Guardar Plato</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">Imagen</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Precio</TableHead>
                <TableHead><span className="sr-only">Acciones</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {menuItems.map(item => (
                <TableRow key={item.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image alt={item.name} className="aspect-square rounded-md object-cover" height="64" src={item.imageUrl} width="64" data-ai-hint="food dish" />
                  </TableCell>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>
                    <Badge variant={item.isAvailable ? 'default' : 'destructive'} className={item.isAvailable ? 'bg-green-500' : ''}>
                      {item.isAvailable ? 'Disponible' : 'Agotado'}
                    </Badge>
                  </TableCell>
                  <TableCell>${item.price.toFixed(2)}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                       <Switch checked={item.isAvailable} onCheckedChange={(checked) => {
                          setMenuItems(currentItems => currentItems.map(i => i.id === item.id ? {...i, isAvailable: checked} : i))
                       }} />
                       <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                       </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
