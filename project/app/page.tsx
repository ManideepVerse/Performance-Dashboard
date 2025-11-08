import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, BarChart3, TrendingUp, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-5xl font-bold tracking-tight">
            High-Performance Dashboard
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-time data visualization handling 10,000+ data points at 60fps using Next.js 14 App Router and Canvas rendering
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                <Activity className="h-5 w-5" />
                Launch Dashboard
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <Activity className="h-8 w-8 mb-2 text-blue-600" />
              <CardTitle>60 FPS</CardTitle>
              <CardDescription>
                Smooth real-time updates with 10,000+ data points
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <BarChart3 className="h-8 w-8 mb-2 text-green-600" />
              <CardTitle>4 Chart Types</CardTitle>
              <CardDescription>
                Line, Bar, Scatter, and Heatmap visualizations
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <TrendingUp className="h-8 w-8 mb-2 text-orange-600" />
              <CardTitle>Real-time Stream</CardTitle>
              <CardDescription>
                New data points every 100ms with smooth animations
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Zap className="h-8 w-8 mb-2 text-purple-600" />
              <CardTitle>Optimized</CardTitle>
              <CardDescription>
                Canvas rendering with React performance patterns
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Features</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid md:grid-cols-2 gap-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>Multiple chart types with Canvas-based rendering</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>Real-time data streaming at 100ms intervals</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>Advanced filtering and time range selection</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>Virtual scrolling for large data tables</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>Performance monitoring with FPS counter</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>Responsive design for all screen sizes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>Next.js 14 App Router with Server Components</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>TypeScript for type safety</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
