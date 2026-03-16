'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Search, BarChart3, MapPin, Bookmark, FileText } from 'lucide-react';

const commands = [
  { href: '/', label: 'Search Jobs', icon: Search },
  { href: '/salary', label: 'Salary Estimator', icon: BarChart3 },
  { href: '/map', label: 'Job Map', icon: MapPin },
  { href: '/saved', label: 'Saved Jobs', icon: Bookmark },
  { href: '/insights', label: 'Market Insights', icon: BarChart3 },
  { href: '/resume', label: 'Resume Analyzer', icon: FileText },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const openPalette = () => setOpen(true);
    document.addEventListener('keydown', down);
    document.addEventListener('open-command-palette', openPalette);
    return () => {
      document.removeEventListener('keydown', down);
      document.removeEventListener('open-command-palette', openPalette);
    };
  }, []);

  const run = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router]
  );

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search or navigate..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          {commands.map(({ href, label, icon: Icon }) => (
            <CommandItem
              key={href}
              onSelect={() => run(href)}
              className="gap-2"
            >
              <Icon className="h-4 w-4" />
              {label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
