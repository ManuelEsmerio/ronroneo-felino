'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  icon: LucideIcon;
  categories: {
    [key: string]: string[]
  };
}

export default function SupportModal({ isOpen, onClose, title, description, icon: Icon, categories }: SupportModalProps) {
  const categoryKeys = Object.keys(categories);
  
  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Icon className="text-primary h-8 w-8" />
            </div>
          <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
          <DialogDescription>
            {description}
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue={categoryKeys[0]} className="w-full mt-4">
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
             {categoryKeys.map((category) => (
              <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
            ))}
          </TabsList>
           {categoryKeys.map((category) => (
                <TabsContent key={category} value={category}>
                    <ul className="mt-6 space-y-3 max-h-64 overflow-y-auto pr-2">
                        {categories[category].map((item) => (
                            <li key={item} className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-slate-700 dark:text-slate-300 font-medium">{item}</span>
                            </li>
                        ))}
                    </ul>
                </TabsContent>
            ))}
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
