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
      <DialogContent className="max-w-4xl p-0">
        {postImage && (
          <div className="relative h-96">
            <Image
              src={postImage.imageUrl}
              alt={postImage.description}
              fill
              className="object-cover rounded-t-lg"
              data-ai-hint={postImage.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <DialogHeader className="p-8 absolute bottom-0">
              <span className="text-primary font-bold text-sm">{post.category}</span>
              <DialogTitle className="text-white text-4xl font-extrabold">{post.title}</DialogTitle>
            </DialogHeader>
          </div>
        )}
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
      </DialogContent>
    </Dialog>
  );
}
