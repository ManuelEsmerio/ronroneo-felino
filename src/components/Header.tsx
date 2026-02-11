'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, PawPrint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';
import { navLinks } from '@/lib/data';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/theme-toggle';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <PawPrint className="text-primary-foreground" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Ronroneo<span className="text-primary text-2xl">.</span>Felino
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-semibold text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "hover:text-primary transition-colors",
                pathname === link.href ? "text-primary border-b-2 border-primary pb-1" : ""
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild size="sm" className='rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all'>
            <Link href="/support#financial">Donar ahora</Link>
          </Button>
          <ThemeToggle />
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center gap-2">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-slate-900 dark:text-white">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background">
              <SheetHeader className="border-b pb-4">
                <Link href="/" className="flex items-center gap-2" onClick={closeMobileMenu}>
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <PawPrint className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <span className="text-lg font-extrabold">
                    Ronroneo<span className="text-primary text-xl">.</span>Felino
                  </span>
                </Link>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className={cn(
                      "font-medium text-lg text-slate-700 dark:text-slate-300 hover:text-primary transition-colors",
                       pathname === link.href ? "text-primary" : ""
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                 <Button asChild className='rounded-full font-bold'>
                    <Link href="/support#financial">Donar ahora</Link>
                </Button>
              </nav>
               <div className="absolute bottom-6 right-6">
                <ThemeToggle />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
