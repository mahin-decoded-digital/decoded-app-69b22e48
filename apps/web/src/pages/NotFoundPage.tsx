import { Compass, Home, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-4xl space-y-8 rounded-3xl border border-border bg-white p-10 shadow-sm">
        <div className="space-y-4 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">404 error</p>
          <h1 className="text-4xl font-bold tracking-tight">This page is not in your workspace</h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            The link may be outdated, typed incorrectly, or the page may have been removed. Use the shortcuts below to jump back into a real workspace page.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Home, title: 'Return home', description: 'Go back to the dashboard overview.', to: '/' },
            { icon: Search, title: 'Browse projects', description: 'Open your active project portfolio.', to: '/projects' },
            { icon: Compass, title: 'See insights', description: 'Review progress and category trends.', to: '/insights' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="rounded-2xl border-border bg-card shadow-sm">
                <CardContent className="space-y-4 p-6">
                  <div className="rounded-full bg-secondary p-3 w-fit">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-foreground">{item.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                  </div>
                  <Button asChild variant="outline">
                    <Link to={item.to}>Open page</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
