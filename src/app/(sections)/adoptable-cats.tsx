'use client';

import { useState } from 'react';
import { cats } from '@/lib/data';
import type { Cat } from '@/lib/data';
import CatCard from './cat-card';
import CatModal from './cat-modal';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default function AdoptableCats() {
  const [selectedCat, setSelectedCat] = useState<Cat | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInterestClick = (cat: Cat) => {
    setSelectedCat(cat);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Add a delay to allow the modal to animate out before clearing the cat
    setTimeout(() => {
        setSelectedCat(null);
    }, 300);
  };

  return (
    <>
      <section id="adopcion" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold text-primary">
              Conoce a tu Futuro Amigo
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Estos adorables gatitos están buscando un hogar lleno de amor.
            </p>
          </div>
            <Carousel
                opts={{
                    align: "start",
                    loop: true,
                }}
                className="w-full"
            >
                <CarouselContent>
                    {cats.map((cat, index) => (
                    <CarouselItem key={index} className="sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                         <div className="p-1">
                            <CatCard cat={cat} onInterestClick={() => handleInterestClick(cat)} />
                        </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex" />
                <CarouselNext className="hidden md:flex" />
            </Carousel>
        </div>
      </section>
      <CatModal cat={selectedCat} isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
}
