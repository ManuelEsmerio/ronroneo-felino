import Link from 'next/link';
import { PawPrint, Instagram, Mail } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon';
import { socialLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <PawPrint className="h-8 w-8 text-primary" />
            <span className="font-headline text-xl font-bold text-foreground">
              Ronroneo Felino
            </span>
          </div>
          <p className="max-w-md text-center font-headline text-lg italic text-foreground/80 md:text-left">
            “Cada ronroneo cuenta. Gracias por ayudarnos a crear más historias felices.”
          </p>
          <div className="flex items-center gap-4">
            <Link href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram className="h-7 w-7 text-foreground/70 transition-colors hover:text-primary" />
            </Link>
            <Link href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon className="h-7 w-7 text-foreground/70 transition-colors hover:text-primary" />
            </Link>
            <Link href={socialLinks.email} aria-label="Email">
              <Mail className="h-7 w-7 text-foreground/70 transition-colors hover:text-primary" />
            </Link>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Ronroneo Felino. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
