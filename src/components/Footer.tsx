import Link from 'next/link';
import {
  PawPrint,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Clock,
} from 'lucide-react';
import { socialLinks, footerNavLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-background-light dark:bg-slate-950 pt-20 pb-10 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <PawPrint className="text-white h-4 w-4" />
              </div>
              <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                Ronroneo<span className="text-primary text-xl">.</span>Felino
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 max-w-sm mb-8">
              Rescatando futuros, un gatito a la vez. Somos una comunidad
              autogestionada dedicada al bienestar felino.
            </p>
            <div className="flex gap-4">
              <Link
                href={socialLinks.facebook}
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href={socialLinks.instagram}
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href={socialLinks.email}
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all"
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Navegación</h4>
            <ul className="space-y-4 text-slate-600 dark:text-slate-400">
              {footerNavLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Contacto</h4>
            <ul className="space-y-4 text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 text-primary shrink-0" />
                <span>Buenos Aires, Argentina</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+54 911 2345-6789</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>Mar - Dom: 10:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} Ronroneo Felino. Todos los derechos
            reservados. Diseñado con amor.
          </p>
        </div>
      </div>
    </footer>
  );
}
