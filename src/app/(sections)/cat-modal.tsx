'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Cat } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AdoptionForm from './adoption-form';
import { ArrowLeft } from 'lucide-react';

interface CatModalProps {
  cat: Cat | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CatModal({ cat, isOpen, onClose }: CatModalProps) {
  const [showAdoptionForm, setShowAdoptionForm] = useState(false);

  if (!cat) return null;

  const catImage = PlaceHolderImages.find((img) => img.id === cat.imageId);

  const handleClose = () => {
    setShowAdoptionForm(false);
    onClose();
  };
  
  const handleFormSubmit = () => {
    // a small delay to show the toast
    setTimeout(() => {
        handleClose();
    }, 1000)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl p-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative aspect-square md:aspect-auto">
                {catImage && (
                    <Image
                    src={catImage.imageUrl}
                    alt={catImage.description}
                    fill
                    className="object-cover rounded-l-lg"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    data-ai-hint={catImage.imageHint}
                    />
                )}
            </div>
            <div className="flex flex-col">
                <div className="p-6 flex-grow overflow-y-auto">
                    {showAdoptionForm ? (
                        <>
                            <Button variant="ghost" size="sm" onClick={() => setShowAdoptionForm(false)} className="mb-4">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Volver a los detalles
                            </Button>
                            <AdoptionForm cat={cat} onFormSubmit={handleFormSubmit} />
                        </>
                    ) : (
                        <>
                            <DialogHeader>
                                <DialogTitle className="font-headline text-4xl mb-4">{cat.name}</DialogTitle>
                                <div className="text-sm text-muted-foreground">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <Badge variant="secondary">{cat.age}</Badge>
                                        {cat.status && (
                                            <Badge variant={cat.status.startsWith('Esterilizado') ? 'default' : 'outline'} className={cat.status.startsWith('Esterilizado') ? 'bg-primary/80 text-primary-foreground' : ''}>
                                                {cat.status}
                                            </Badge>
                                        )}
                                    </div>
                                    <p className="text-base text-muted-foreground">{cat.personality}</p>
                                </div>
                            </DialogHeader>
                            <div className="py-6">
                                <h4 className="font-bold text-lg mb-2">Un poco más sobre {cat.name}...</h4>
                                <p className="text-muted-foreground">{cat.story}</p>
                            </div>
                        </>
                    )}
                </div>

                {!showAdoptionForm && (
                     <DialogFooter className="p-6 bg-card rounded-b-lg md:rounded-bl-none md:rounded-br-lg border-t">
                        <Button variant="outline" onClick={handleClose}>Cerrar</Button>
                        <Button className="font-headline" onClick={() => setShowAdoptionForm(true)}>¡Adoptar a {cat.name}!</Button>
                    </DialogFooter>
                )}
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
