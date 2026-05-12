'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as Icons from 'lucide-react';
import { navItems } from '@/data/demo';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 shrink-0 border-r border-white/10 bg-black/20 p-4 backdrop-blur-xl">
      <h1 className="mb-6 text-xl font-bold text-cyan-300">Tanvyr Nexus</h1>
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = Icons[item.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
          return (
            <Link key={item.href} href={item.href} className={cn('flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/10', pathname === item.href && 'bg-cyan-500/20 text-cyan-200')}>
              {Icon ? <Icon className="h-4 w-4" /> : null}
              {item.title}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
