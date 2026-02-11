'use client';

import { useState, useMemo, useEffect } from 'react';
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
import { cn } from '@/lib/utils';

const ITEMS_PER_PAGE = 6;

export default function AdoptableCats({
  initialSearchTerm = '',
}: {
  initialSearchTerm?: string | null;
}) {
  const [selectedCat, setSelectedCat] = useState<Cat | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState(initialSearchTerm || '');
  const [age, setAge] = useState('all');
  const [sex, setSex] = useState('all');
  const [energy, setEnergy] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setSearchTerm(initialSearchTerm || '');
    setCurrentPage(1);
  }, [initialSearchTerm]);

  const filteredCats = useMemo(() => {
    setCurrentPage(1);
    return cats.filter((cat) => {
      const searchTermMatch = cat.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const ageMatch = age === 'all' || cat.category.toLowerCase() === age;
      const sexMatch = sex === 'all' || cat.sex.toLowerCase() === sex;
      const energyMatch = energy === 'all' || cat.energy.toLowerCase() === energy;
      return searchTermMatch && ageMatch && sexMatch && energyMatch;
    });
  }, [searchTerm, age, sex, energy]);

  const totalPages = Math.ceil(filteredCats.length / ITEMS_PER_PAGE);
  const paginatedCats = useMemo(() => filteredCats.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  ), [currentPage, filteredCats]);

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

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getPaginationButtons = () => {
    const pageNumbers = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pageNumbers.push(1, 2, 3, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1, '...', totalPages - 2, totalPages - 1, totalPages);
      } else {
        pageNumbers.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    return pageNumbers;
  }

  return (
    <>
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 mb-10 flex flex-col lg:flex-row gap-4 items-stretch">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
          <Input
            className="w-full h-full pl-12 pr-4 py-3 bg-background-light dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 transition-all outline-none"
            placeholder="Buscar por nombre..."
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex-1 flex flex-col sm:flex-row gap-4 items-stretch">
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Select value={age} onValueChange={(value) => setAge(value)}>
              <SelectTrigger className="w-full bg-background-light dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 font-medium text-slate-600 dark:text-slate-300 outline-none cursor-pointer">
                <SelectValue placeholder="Edad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las edades</SelectItem>
                <SelectItem value="cachorro">Cachorro</SelectItem>
                <SelectItem value="joven">Joven</SelectItem>
                <SelectItem value="adulto">Adulto</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sex} onValueChange={(value) => setSex(value)}>
              <SelectTrigger className="w-full bg-background-light dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 font-medium text-slate-600 dark:text-slate-300 outline-none cursor-pointer">
                <SelectValue placeholder="Sexo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Ambos sexos</SelectItem>
                <SelectItem value="macho">Macho</SelectItem>
                <SelectItem value="hembra">Hembra</SelectItem>
              </SelectContent>
            </Select>
            <Select value={energy} onValueChange={(value) => setEnergy(value)}>
              <SelectTrigger className="w-full bg-background-light dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 font-medium text-slate-600 dark:text-slate-300 outline-none cursor-pointer">
                <SelectValue placeholder="Energía" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toda energía</SelectItem>
                <SelectItem value="baja">Baja</SelectItem>
                <SelectItem value="media">Media</SelectItem>
                <SelectItem value="alta">Alta</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {paginatedCats.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {paginatedCats.map((cat) => (
            <CatCard
              key={cat.name}
              cat={cat}
              onInterestClick={() => handleInterestClick(cat)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-2">
            No se encontraron gatitos
          </p>
          <p className="text-slate-500">
            Intenta ajustar tus filtros de búsqueda.
          </p>
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-12 flex flex-col items-center">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-6">
            Mostrando{' '}
            <span className="text-slate-900 dark:text-white font-bold">
              {paginatedCats.length}
            </span>{' '}
            de{' '}
            <span className="text-slate-900 dark:text-white font-bold">
              {filteredCats.length}
            </span>{' '}
            gatitos
          </p>
          <nav className="flex items-center gap-2">
            <Button
              variant="ghost"
              className="flex items-center gap-1 px-4 py-2 rounded-full font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </Button>
            <div className="flex items-center gap-1 mx-4">
              {getPaginationButtons().map((page, index) =>
                typeof page === 'number' ? (
                  <Button
                    key={page}
                    size="icon"
                    onClick={() => handlePageChange(page)}
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all',
                      currentPage === page
                        ? 'bg-primary text-slate-900 font-bold shadow-lg shadow-primary/30'
                        : 'hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                    )}
                  >
                    {page}
                  </Button>
                ) : (
                  <span key={`ellipsis-${index}`} className="w-10 h-10 flex items-center justify-center text-slate-400">
                    {page}
                  </span>
                )
              )}
            </div>
            <Button
              variant="ghost"
              className="flex items-center gap-1 px-4 py-2 rounded-full font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </Button>
          </nav>
        </div>
      )}
      <CatModal
        cat={selectedCat}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
