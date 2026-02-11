import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { blogPosts } from '@/lib/data';

export default function Blog() {
  return (
    <section id="blog" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold text-primary">
            Nuestro Blog
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Historias de rescate, consejos de cuidado y más.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => {
            const postImage = PlaceHolderImages.find(
              (img) => img.id === post.imageId
            );
            return (
              <Card key={post.title} className="flex flex-col overflow-hidden">
                <CardHeader className="p-0">
                  <div className="aspect-video relative w-full">
                    {postImage && (
                      <Image
                        src={postImage.imageUrl}
                        alt={postImage.description}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        data-ai-hint={postImage.imageHint}
                      />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow p-6">
                  <CardTitle className="font-headline text-2xl">{post.title}</CardTitle>
                  <p className="mt-4 text-muted-foreground">{post.excerpt}</p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button asChild variant="outline" className="w-full font-headline">
                    <Link href="#">Leer más</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
