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
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <PawPrint className="text-slate-900" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Ronroneo<span className="text-primary">Felino</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'hover:text-primary transition-colors',
                pathname === link.href
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-slate-800 dark:text-slate-300'
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button className="bg-primary text-slate-900 font-bold px-6 py-2 rounded-full hover:shadow-lg hover:shadow-primary/20 transition-all h-auto">
            Iniciar Sesión
          </Button>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center gap-2">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-slate-900 dark:text-white"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background">
              <SheetHeader className="border-b pb-4">
                <Link
                  href="/"
                  className="flex items-center gap-2"
                  onClick={closeMobileMenu}
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <PawPrint className="h-4 w-4 text-slate-900" />
                  </div>
                  <span className="text-lg font-extrabold">
                    Ronroneo<span className="text-primary">Felino</span>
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
                      'font-medium text-lg text-slate-700 dark:text-slate-300 hover:text-primary transition-colors',
                      pathname === link.href ? 'text-primary' : ''
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <Button className="bg-primary text-slate-900 font-bold px-6 py-2 rounded-full hover:shadow-lg hover:shadow-primary/20 transition-all h-auto">
                  Iniciar Sesión
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
