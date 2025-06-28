import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { UtensilsCrossed } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="text-primary h-8 w-8" />
          <h1 className="text-2xl font-bold font-headline text-foreground">RestoAssist</h1>
        </div>
        <nav>
          <Button asChild variant="outline">
            <Link href="/dashboard">Panel de Personal</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="relative w-full h-[60vh] flex items-center justify-center text-center text-white">
          <Image
            src="https://placehold.co/1920x1080.png"
            alt="Mesa de restaurante elegante"
            data-ai-hint="restaurant table"
            layout="fill"
            objectFit="cover"
            className="z-0 brightness-50"
          />
          <div className="relative z-10 p-4">
            <h2 className="text-5xl md:text-7xl font-headline font-bold drop-shadow-lg">
              Una experiencia culinaria inolvidable.
            </h2>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
              Explora nuestro menú, ordena desde tu mesa y disfruta de sabores que deleitan el alma.
            </p>
            <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/menu">Ver el Menú</Link>
            </Button>
          </div>
        </section>

        <section className="bg-background py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <h3 className="text-2xl font-headline font-bold text-foreground">Menú Digital</h3>
              <p className="mt-2 text-muted-foreground">Acceso instantáneo a nuestros platos con un solo toque.</p>
            </div>
            <div className="flex flex-col items-center">
              <h3 className="text-2xl font-headline font-bold text-foreground">Auto-Pedido Fácil</h3>
              <p className="mt-2 text-muted-foreground">Ordena a tu ritmo, directamente desde tu smartphone.</p>
            </div>
            <div className="flex flex-col items-center">
              <h3 className="text-2xl font-headline font-bold text-foreground">Pago Seguro</h3>
              <p className="mt-2 text-muted-foreground">Paga de forma rápida y segura sin esperar la cuenta.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; {new Date().getFullYear()} RestoAssist. Todos los derechos reservados.</p>
          <Link href="/feedback" className="text-sm text-primary hover:underline mt-2 inline-block">Danos tu opinión</Link>
        </div>
      </footer>
    </div>
  );
}
