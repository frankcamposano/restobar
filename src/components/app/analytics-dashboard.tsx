'use client';

import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { DollarSign, Star, Utensils } from 'lucide-react';

const salesData = [
  { name: 'Lun', 'Ventas': 400 },
  { name: 'Mar', 'Ventas': 300 },
  { name: 'Mié', 'Ventas': 600 },
  { name: 'Jue', 'Ventas': 800 },
  { name: 'Vie', 'Ventas': 1500 },
  { name: 'Sáb', 'Ventas': 2000 },
  { name: 'Dom', 'Ventas': 1800 },
];

const topDishesData = [
  { name: 'Lasaña', value: 400, fill: 'hsl(var(--chart-1))' },
  { name: 'Pizza', value: 300, fill: 'hsl(var(--chart-2))' },
  { name: 'Risotto', value: 300, fill: 'hsl(var(--chart-3))' },
  { name: 'Bruschetta', value: 200, fill: 'hsl(var(--chart-4))' },
];

export function AnalyticsDashboard() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">$45,231.89</div>
          <p className="text-xs text-muted-foreground">+20.1% desde el mes pasado</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pedidos de Hoy</CardTitle>
          <Utensils className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+235</div>
          <p className="text-xs text-muted-foreground">+18.1% desde ayer</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Satisfacción Cliente</CardTitle>
          <Star className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">4.8/5</div>
          <p className="text-xs text-muted-foreground">Basado en 230 reseñas</p>
        </CardContent>
      </Card>
      <Card className="md:col-span-2 lg:col-span-2">
        <CardHeader>
          <CardTitle>Ventas Semanales</CardTitle>
          <CardDescription>Un resumen de las ventas de esta semana.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                }}
              />
              <Bar dataKey="Ventas" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card className="md:col-span-2 lg:col-span-2">
        <CardHeader>
          <CardTitle>Platos Más Vendidos</CardTitle>
          <CardDescription>Los platos más populares de esta semana.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                }}
              />
              <Pie data={topDishesData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
