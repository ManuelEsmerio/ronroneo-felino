'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, PawPrint, Search } from 'lucide-react';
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
import { SearchDialog } from './SearchDialog';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const pathname = usePathname();

  React.useEffect(() => {
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <PawPrint className="text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white uppercase">
              Ronroneo <span className="text-primary font-normal">Felino</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600 dark:text-slate-300">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'hover:text-primary transition-colors pb-1',
                  pathname === link.href
                    ? 'text-primary border-b-2 border-primary'
                    : ''
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="rounded-full bg-slate-100 dark:bg-white/5 hover:bg-primary/20 transition-colors" onClick={() => setIsSearchOpen(true)}>
                  <Search className="h-5 w-5 text-slate-600 dark:text-slate-300" />
              </Button>
              <Button asChild className="bg-primary text-white font-bold px-6 py-2.5 rounded-full text-sm shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all h-auto hidden sm:flex">
                  <Link href="/adoption">Adoptar</Link>
              </Button>
              <div className="md:hidden">
                  <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                      <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                          <Menu />
                          <span className="sr-only">Abrir menú</span>
                      </Button>
                      </SheetTrigger>
                      <SheetContent>
                      <SheetHeader>
                          <Link href="/" className="flex items-center gap-2 mb-4" onClick={closeMobileMenu}>
                              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                  <PawPrint className="h-4 w-4 text-white" />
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
                          <Button asChild className="w-full mt-4">
                              <Link href="/adoption">Adoptar</Link>
                          </Button>
                      </nav>
                      </SheetContent>
                  </Sheet>
              </div>
          </div>
        </div>
      </header>
      <SearchDialog isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} />
    </>
  );
}
