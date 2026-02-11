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
import { ThemeToggle } from './theme-toggle';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="#inicio" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <PawPrint className="text-white" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Ronroneo<span className="text-primary text-2xl">.</span>Felino
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
          <Button asChild className="bg-primary text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
            <Link href="#donar">Quiero ayudar</Link>
          </Button>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-slate-900 dark:text-white">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background-light dark:bg-background-dark">
              <SheetHeader className="border-b border-primary/10 pb-4">
                <Link href="#inicio" className="flex items-center gap-2" onClick={closeMobileMenu}>
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <PawPrint className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-lg font-extrabold">
                    Ronroneo<span className="text-primary text-xl">.</span>Felino
                  </span>
                </Link>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-6">
                {[...navLinks, { href: '#donar', label: 'Quiero ayudar' }].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="font-medium text-lg text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
