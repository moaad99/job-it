'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun, Monitor, Search, Bookmark, BarChart3, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore, type Theme } from '@/store/use-app-store';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Jobs', icon: Search },
  { href: '/salary', label: 'Salary', icon: BarChart3 },
  { href: '/map', label: 'Map', icon: MapPin },
  { href: '/saved', label: 'Saved', icon: Bookmark },
  { href: '/insights', label: 'Insights', icon: BarChart3 },
];

export function Header() {
  const pathname = usePathname();
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);

  const cycleTheme = () => {
    const next: Theme[] = ['light', 'dark', 'system'];
    const i = next.indexOf(theme);
    setTheme(next[(i + 1) % 3]);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <span className="bg-primary text-primary-foreground rounded-lg px-2 py-1">
            JobIT
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}>
              <Button
                variant={pathname === href ? 'secondary' : 'ghost'}
                size="sm"
                className={cn(
                  'gap-2',
                  pathname === href && 'bg-primary/10 text-primary'
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="hidden sm:flex gap-1.5 text-muted-foreground"
            onClick={() => {
              document.dispatchEvent(new Event('open-command-palette'));
            }}
          >
            <span className="text-xs">⌘</span>K
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={cycleTheme}
            title={`Theme: ${theme}`}
          >
            {theme === 'light' ? (
              <Sun className="h-4 w-4" />
            ) : theme === 'dark' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Monitor className="h-4 w-4" />
            )}
          </Button>
          <Link href="/resume">
            <Button variant="outline" size="sm">
              Resume AI
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
