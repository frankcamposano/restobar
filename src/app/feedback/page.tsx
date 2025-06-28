'use client';
import { summarizeCustomerFeedback } from '@/ai/flows/summarize-customer-feedback';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { Loader2, ThumbsUp } from 'lucide-react';

type SummaryState = {
  summary: string;
  improvementAreas: string;
} | null;

export default function FeedbackPage() {
  const [serviceSpeed, setServiceSpeed] = useState([5]);
  const [foodQuality, setFoodQuality] = useState([5]);
  const [overallSatisfaction, setOverallSatisfaction] = useState([5]);
  const [comments, setComments] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [summary, setSummary] = useState<SummaryState>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSummary(null);
    try {
      const result = await summarizeCustomerFeedback({ feedback: comments });
      setSummary(result);
    } catch (error) {
      console.error('Error summarizing feedback:', error);
    }
    setIsLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container mx-auto max-w-2xl py-12 px-4">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center">
              <ThumbsUp className="h-8 w-8" />
            </div>
            <CardTitle className="font-headline text-3xl mt-4">¡Gracias por tu opinión!</CardTitle>
            <CardDescription>Valoramos tus comentarios y los usaremos para mejorar.</CardDescription>
          </CardHeader>
          {summary && (
            <CardContent>
              <div className="text-left space-y-4 bg-muted p-4 rounded-lg">
                <div>
                  <h3 className="font-bold text-lg">Resumen de IA:</h3>
                  <p>{summary.summary}</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Áreas de Mejora Sugeridas:</h3>
                  <p>{summary.improvementAreas}</p>
                </div>
              </div>
            </CardContent>
          )}
           <CardFooter className='flex-col gap-4'>
             <Button onClick={() => setSubmitted(false)}>Enviar otra opinión</Button>
             <Button variant="link" asChild><a href="/">Volver al inicio</a></Button>
           </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl py-12 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Tu Opinión Importa</CardTitle>
          <CardDescription>Ayúdanos a mejorar tu experiencia. Tómate un momento para dejarnos tus comentarios.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-8">
            <div className="space-y-2">
              <Label htmlFor="service-speed">Velocidad del Servicio: {serviceSpeed[0]}/10</Label>
              <Slider id="service-speed" defaultValue={[5]} max={10} step={1} onValueChange={setServiceSpeed} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="food-quality">Calidad de la Comida: {foodQuality[0]}/10</Label>
              <Slider id="food-quality" defaultValue={[5]} max={10} step={1} onValueChange={setFoodQuality} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="overall-satisfaction">Satisfacción General: {overallSatisfaction[0]}/10</Label>
              <Slider id="overall-satisfaction" defaultValue={[5]} max={10} step={1} onValueChange={setOverallSatisfaction} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="comments">Comentarios Adicionales</Label>
              <Textarea id="comments" placeholder="Cuéntanos más sobre tu experiencia..." value={comments} onChange={(e) => setComments(e.target.value)} />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Enviando...' : 'Enviar Opinión'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
