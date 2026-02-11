'use client';

import { useState } from 'react';
import { cats } from '@/lib/data';
import type { Cat } from '@/lib/data';
import CatCard from './cat-card';
import CatModal from './cat-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';

export default function AdoptableCats() {
  const [selectedCat, setSelectedCat] = useState<Cat | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInterestClick = (cat: Cat) => {
    setSelectedCat(cat);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedCat(null);
    }, 300);
  };

  return (
    <>
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 mb-10 flex flex-col lg:flex-row gap-4 items-stretch">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
          <Input
            className="w-full h-full pl-12 pr-4 py-3 bg-background-light dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 transition-all outline-none"
            placeholder="Buscar por nombre..."
            type="text"
          />
        </div>
        <div className="flex-1 flex flex-col sm:flex-row gap-4 items-stretch">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Select>
                <SelectTrigger className="w-full bg-background-light dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 font-medium text-slate-600 dark:text-slate-300 outline-none cursor-pointer">
                  <SelectValue placeholder="Edad" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cachorro">Cachorro</SelectItem>
                  <SelectItem value="joven">Joven</SelectItem>
                  <SelectItem value="adulto">Adulto</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full bg-background-light dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 font-medium text-slate-600 dark:text-slate-300 outline-none cursor-pointer">
                  <SelectValue placeholder="Sexo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="macho">Macho</SelectItem>
                  <SelectItem value="hembra">Hembra</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full bg-background-light dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 font-medium text-slate-600 dark:text-slate-300 outline-none cursor-pointer">
                  <SelectValue placeholder="Energía" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="baja">Baja</SelectItem>
                  <SelectItem value="media">Media</SelectItem>
                  <SelectItem value="alta">Alta</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="bg-primary/20 text-emerald-800 dark:text-primary font-bold px-6 rounded-lg hover:bg-primary hover:text-white transition-all">
              Aplicar Filtros
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {cats.map((cat) => (
          <CatCard
            key={cat.name}
            cat={cat}
            onInterestClick={() => handleInterestClick(cat)}
          />
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-6">
          Mostrando{' '}
          <span className="text-slate-900 dark:text-white font-bold">6</span> de{' '}
          <span className="text-slate-900 dark:text-white font-bold">48</span>{' '}
          gatitos
        </p>
        <nav className="flex items-center gap-2">
          <Button
            variant="ghost"
            className="flex items-center gap-1 px-4 py-2 rounded-full font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
          >
            <ChevronLeft className="h-4 w-4" />
            Anterior
          </Button>
          <div className="flex items-center gap-1 mx-4">
            <Button
              size="icon"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-primary text-slate-900 font-bold shadow-lg shadow-primary/30"
            >
              1
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium transition-all"
            >
              2
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium transition-all"
            >
              3
            </Button>
            <span className="w-10 h-10 flex items-center justify-center text-slate-400">
              ...
            </span>
            <Button
              size="icon"
              variant="ghost"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium transition-all"
            >
              8
            </Button>
          </div>
          <Button
            variant="ghost"
            className="flex items-center gap-1 px-4 py-2 rounded-full font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
          >
            Siguiente
            <ChevronRight className="h-4 w-4" />
          </Button>
        </nav>
      </div>
      <CatModal
        cat={selectedCat}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
