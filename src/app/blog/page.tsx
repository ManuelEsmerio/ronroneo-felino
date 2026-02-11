'use client';
import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MessageCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { blogPosts, type BlogPost } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import BlogModal from '../(sections)/blog-modal';
import { Progress } from '@/components/ui/progress';

type Category = 'Todas' | 'Finales Felices' | 'Consejos de Salud' | 'Transparencia';

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>('Todas');

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post);
  };

  const handleCloseModal = () => {
    setSelectedPost(null);
  };

  const featuredPost = blogPosts.find((post) => post.featured);
  const otherPosts = blogPosts.filter(
    (post) =>
      !post.featured &&
      (activeCategory === 'Todas' || post.category === activeCategory)
  );

  const categories: Category[] = ['Todas', 'Finales Felices', 'Consejos de Salud', 'Transparencia'];

  const featuredImage = PlaceHolderImages.find(
    (img) => img.id === featuredPost?.imageId
  );

  return (
    <>
      <main className="max-w-7xl mx-auto px-6 py-12">
        {featuredPost && featuredImage && (
          <section className="mb-16">
            <div
              className="relative group overflow-hidden rounded-xl h-[500px] flex items-end cursor-pointer"
              onClick={() => handlePostClick(featuredPost)}
            >
              <Image
                src={featuredImage.imageUrl}
                alt={featuredImage.description}
                fill
                priority
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-ai-hint={featuredImage.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="relative p-8 md:p-12 w-full max-w-3xl">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-widest mb-4">
                  <Sparkles className="h-4 w-4" /> Finales Felices
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                  {featuredPost.title}
                </h1>
                <p className="text-slate-200 text-lg mb-6 line-clamp-2 max-w-2xl">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-6 text-white/80 text-sm font-medium">
                  <span className="flex items-center gap-2">
                    <Clock className="h-4 w-4" /> {featuredPost.readTime} min de
                    lectura
                  </span>
                  <span className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" /> {featuredPost.comments}{' '}
                    comentarios
                  </span>
                  <div className="ml-auto flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                    Leer más <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
              <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl border border-white/20 hidden md:block">
                <span className="block text-white text-xs uppercase font-bold tracking-tighter opacity-70">
                  Destacado
                </span>
                <span className="text-primary text-xl font-extrabold">
                  HISTORIA DE ÉXITO
                </span>
              </div>
            </div>
          </section>
        )}

        <section className="mb-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  variant={activeCategory === category ? 'default' : 'outline'}
                  className={cn('rounded-full font-bold text-sm transition-all px-6 py-2.5 h-auto',
                    activeCategory !== category && 'bg-white dark:bg-white/5 border-primary/20 hover:border-primary text-slate-600 dark:text-slate-300'
                  )}
                >
                  {category}
                </Button>
              ))}
            </div>
            <div className="hidden lg:flex items-center gap-2 text-slate-400">
              <span className="text-sm font-medium">Ordenar por:</span>
              <Select defaultValue="recent">
                <SelectTrigger className="bg-transparent border-none focus:ring-0 text-sm font-bold text-slate-900 dark:text-white cursor-pointer w-auto gap-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Más recientes</SelectItem>
                  <SelectItem value="popular">Más populares</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        <div className="masonry-grid gap-8">
          {otherPosts.map((post) => (
            <div
              key={post.id}
              className="masonry-item"
              onClick={() => handlePostClick(post)}
            >
              <BlogCard post={post} />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12 mb-20">
          <nav className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="border border-primary/20 text-slate-400 hover:text-primary">
              <ChevronLeft />
            </Button>
            <Button size="icon" className="font-bold">1</Button>
            <Button variant="ghost" size="icon" className="border border-primary/20 text-slate-500 hover:text-primary">2</Button>
            <Button variant="ghost" size="icon" className="border border-primary/20 text-slate-500 hover:text-primary">3</Button>
            <span className="px-2 text-slate-400">...</span>
            <Button variant="ghost" size="icon" className="border border-primary/20 text-slate-400 hover:text-primary">
              <ChevronRight />
            </Button>
          </nav>
        </div>

        <section className="bg-slate-900 dark:bg-black rounded-xl p-8 md:p-16 relative overflow-hidden">
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                No te pierdas ninguna historia de éxito
              </h2>
              <p className="text-slate-400 text-lg">
                Suscríbete a nuestro boletín y recibe noticias semanales sobre
                nuestros rescates y consejos felinos.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Tu correo electrónico"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent outline-none h-auto"
              />
              <Button size="lg" className="px-8 py-4 h-auto rounded-full font-bold hover:scale-105 active:scale-95 transition-all">
                Unirse ahora
              </Button>
            </div>
          </div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        </section>
      </main>
      <BlogModal
        post={selectedPost}
        isOpen={!!selectedPost}
        onClose={handleCloseModal}
      />
    </>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  const postImage = PlaceHolderImages.find((img) => img.id === post.imageId);

  if (post.category === 'Transparencia' && post.id === 'reporte-impacto') {
    return (
      <Card className="masonry-item group bg-primary/5 rounded-xl border-primary/5 hover:border-primary/20 hover:shadow-2xl transition-all duration-300 p-8 cursor-pointer">
        <CardHeader className="p-0">
          <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-bold uppercase mb-4 inline-block self-start">
            Transparencia
          </span>
          <h3 className="text-2xl font-extrabold mb-4">{post.title}</h3>
        </CardHeader>
        <CardContent className="p-0">
          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Gatos Rescatados</span>
              <span className="font-bold text-primary">24</span>
            </div>
            <Progress value={70} className="h-1.5" />
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Fondos Recaudados</span>
              <span className="font-bold text-primary">$4,250</span>
            </div>
          </div>
          <p className="inline-block text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white border-b-2 border-primary pb-1">
            Ver desglose completo
          </p>
        </CardContent>
      </Card>
    );
  }
  
  if (post.id === 'donde-van-donaciones') {
    return (
       <Card className="masonry-item group bg-primary rounded-xl shadow-xl p-8 text-white relative overflow-hidden cursor-pointer">
         <Mail className="absolute -bottom-4 -right-4 h-24 w-24 opacity-10" />
         <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-[10px] font-bold uppercase mb-4 inline-block">Transparencia</span>
         <h3 className="text-2xl font-extrabold mb-4 leading-tight">{post.title}</h3>
         <p className="text-white/90 text-sm mb-6 leading-relaxed">
           {post.excerpt}
         </p>
         <Button className="bg-white text-primary font-bold text-sm shadow-lg hover:bg-slate-50 transition-colors">
           Ver Reportes Anuales
         </Button>
       </Card>
    )
  }

  return (
    <Card className="masonry-item group bg-white dark:bg-white/5 rounded-xl overflow-hidden border border-primary/5 hover:border-primary/20 hover:shadow-2xl transition-all duration-300 cursor-pointer">
      <CardHeader className="p-0">
        <div
          className={cn(
            'relative overflow-hidden',
            post.aspectRatio === '3/4' ? 'aspect-[3/4]' : 'aspect-video'
          )}
        >
          {postImage && (
            <Image
              src={postImage.imageUrl}
              alt={postImage.description}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              data-ai-hint={postImage.imageHint}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-blue-500 text-white text-[10px] font-bold uppercase">
            {post.category}
          </span>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <h3 className="text-xl font-extrabold mb-3 group-hover:text-primary transition-colors">
          {post.title}
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
          {post.excerpt}
        </p>
      </CardContent>
      <CardFooter className="p-6 pt-0 border-t border-slate-100 dark:border-white/10">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3 text-xs text-slate-400 font-semibold uppercase">
            <span>{post.readTime} min read</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span>{post.comments} comments</span>
          </div>
          <Bookmark className="text-primary/40 group-hover:text-primary transition-colors" />
        </div>
      </CardFooter>
    </Card>
  );
}

