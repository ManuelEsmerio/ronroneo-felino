import Link from 'next/link';
import {
  PawPrint,
  Share2,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Clock,
  Heart,
} from 'lucide-react';
import { socialLinks, footerNavLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <PawPrint className="text-white h-4 w-4" />
              </div>
              <span className="font-extrabold text-xl dark:text-white">
                Ronroneo<span className="text-primary">.</span>Felino
              </span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              Rescatando futuros, un gatito a la vez. Somos una comunidad
              autogestionada dedicada al bienestar felino en Buenos Aires.
            </p>
            <div className="flex gap-4">
               <Link
                href={socialLinks.facebook}
                className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:text-primary transition-colors"
              >
                <Share2 className="h-5 w-5" />
              </Link>
              <Link
                href={socialLinks.instagram}
                className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:text-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href={socialLinks.email}
                className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:text-primary transition-colors"
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div>
            <h5 className="font-bold mb-6 dark:text-white">Navegación</h5>
            <ul className="space-y-4">
              {footerNavLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 dark:text-white">Contacto</h5>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4 mt-1 text-primary shrink-0" />
                <span>Buenos Aires, Argentina</span>
              </li>
              <li className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                <Phone className="h-4 w-4 text-primary" />
                <span>+54 911 2345-6789</span>
              </li>
              <li className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                <Clock className="h-4 w-4 text-primary" />
                <span>Mar - Dom: 10:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 dark:border-slate-800 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Ronroneo Felino. Todos los derechos
            reservados.
          </p>
           <p className="text-slate-400 text-sm flex items-center gap-1">Diseñado con <Heart className="text-red-400 h-4 w-4" /> para los gatitos.</p>
        </div>
      </div>
    </footer>
  );
}
