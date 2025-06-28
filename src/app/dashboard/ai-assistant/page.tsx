'use client';
import { generateMenuSuggestions } from '@/ai/flows/generate-menu-suggestions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';
import { useState } from 'react';

type SuggestionState = {
  suggestedMenuItems: string;
  reasoning: string;
} | null;

export default function AiAssistantPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<SuggestionState>(null);
  const [history, setHistory] = useState('Cliente pidió Lasaña la semana pasada, y Pizza Margherita hace dos semanas.');
  const [inventory, setInventory] = useState('Abundancia de tomates frescos, mozzarella y albahaca. Queda poco risotto.');
  const [popular, setPopular] = useState('La Pizza Margherita es la más vendida, seguida por la Lasaña.');
  const [restrictions, setRestrictions] = useState('');

  const handleGetSuggestion = async () => {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await generateMenuSuggestions({
        customerOrderHistory: history,
        currentInventory: inventory,
        popularMenuItems: popular,
        dietaryRestrictions: restrictions,
      });
      setSuggestion(result);
    } catch (error) {
      console.error('Error getting suggestions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Asistente de Camarero IA</CardTitle>
          <CardDescription>Obtén sugerencias de menú personalizadas para tus clientes.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="history">Historial del Cliente</Label>
            <Textarea id="history" placeholder="Ej: Pidió Lasaña la semana pasada..." value={history} onChange={e => setHistory(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="inventory">Inventario Actual</Label>
            <Textarea id="inventory" placeholder="Ej: Abundancia de tomates, poco risotto..." value={inventory} onChange={e => setInventory(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="popular">Platos Populares</Label>
            <Textarea id="popular" placeholder="Ej: La Pizza Margherita es la más vendida..." value={popular} onChange={e => setPopular(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="restrictions">Restricciones Dietéticas (Opcional)</Label>
            <Input id="restrictions" placeholder="Ej: Sin gluten, vegetariano..." value={restrictions} onChange={e => setRestrictions(e.target.value)} />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleGetSuggestion} disabled={isLoading} className="w-full">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            {isLoading ? 'Generando...' : 'Obtener Sugerencias'}
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Sugerencias Generadas</CardTitle>
          <CardDescription>Recomendaciones de la IA para el cliente.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 min-h-[300px]">
          {isLoading && (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {suggestion && (
            <div className="space-y-4 text-sm">
              <div>
                <h3 className="font-bold text-lg mb-2">Platos Sugeridos:</h3>
                <p className="whitespace-pre-wrap">{suggestion.suggestedMenuItems}</p>
              </div>
              <div className="pt-4 border-t">
                <h3 className="font-bold text-lg mb-2">Razonamiento:</h3>
                <p className="whitespace-pre-wrap">{suggestion.reasoning}</p>
              </div>
            </div>
          )}
          {!isLoading && !suggestion && (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <p>Las sugerencias aparecerán aquí.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
