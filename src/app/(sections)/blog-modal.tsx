'use client';

import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { BlogPost } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Clock, MessageCircle, User } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface BlogModalProps {
  post: BlogPost | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function BlogModal({ post, isOpen, onClose }: BlogModalProps) {
  if (!post) return null;

  const postImage = PlaceHolderImages.find((img) => img.id === post.imageId);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 max-h-[90vh] flex flex-col">
        {postImage && (
          <div className="relative h-96 flex-shrink-0">
            <Image
              src={postImage.imageUrl}
              alt={postImage.description}
              fill
              className="object-cover rounded-t-lg"
              data-ai-hint={postImage.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <DialogHeader>
                <span className="text-primary font-bold text-sm text-left">{post.category}</span>
                <DialogTitle className="text-white text-4xl font-extrabold text-left">{post.title}</DialogTitle>
              </DialogHeader>
            </div>
          </div>
        )}
        <ScrollArea className="flex-grow">
          <div className="p-8">
              <div className="flex items-center gap-6 text-slate-500 dark:text-slate-400 text-sm mb-8">
                  <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4" /> {post.readTime} min de lectura
                  </span>
                  <span className="flex items-center gap-2">
                      <MessageCircle className="h-4 w-4" /> {post.comments} comentarios
                  </span>
                  <span className="flex items-center gap-2">
                      <User className="h-4 w-4" /> Por Equipo Ronroneo
                  </span>
              </div>
              <div
                  className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300"
                  dangerouslySetInnerHTML={{ __html: post.content }}
              />
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
