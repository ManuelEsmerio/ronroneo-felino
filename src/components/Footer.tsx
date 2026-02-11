import Link from 'next/link';
import { PawPrint, Facebook, Instagram, Mail } from 'lucide-react';
import { socialLinks, footerNavLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <PawPrint className="text-primary-foreground" />
              </div>
              <span className="font-extrabold text-xl tracking-tight">
                Ronroneo<span className="text-primary">Felino</span>
              </span>
            </Link>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              Somos una protectora sin ánimo de lucro. Cada recurso se destina
              íntegramente al bienestar de nuestros rescatados.
            </p>
            <div className="flex gap-4">
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={socialLinks.email}
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div className="space-y-6">
            <h5 className="font-bold text-sm uppercase tracking-widest text-primary">
              Refugio
            </h5>
            <ul className="space-y-4 text-slate-400">
              {footerNavLinks.map((link) => (
                 <li key={link.href}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                        {link.label}
                    </Link>
                 </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <h5 className="font-bold text-sm uppercase tracking-widest text-primary">
              Contacto
            </h5>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-2 italic">
                <a href={socialLinks.email}>hola@ronroneofelino.org</a>
              </li>
              <li className="flex items-center gap-2 italic">
                <a href="tel:+5491123456789">+54 911 2345-6789</a>
              </li>
              <li className="flex items-center gap-2 italic">
                Buenos Aires, Argentina
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>
            © {new Date().getFullYear()} Ronroneo Felino. Diseñado con amor para los gatitos.
          </p>
        </div>
      </div>
    </footer>
  );
}
