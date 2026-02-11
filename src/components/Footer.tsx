import Link from 'next/link';
import { PawPrint, Instagram, Mail } from 'lucide-react';
import { socialLinks } from '@/lib/data';
import { TwitterIcon } from './icons/twitter-icon';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <PawPrint className="text-slate-900 h-5 w-5" />
            </div>
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              Ronroneo<span className="text-primary">Felino</span>
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs">
            Cambiando vidas, un miau a la vez. Asociación sin fines de lucro
            dedicada al rescate felino.
          </p>
        </div>
        <div className="flex gap-6">
          <a
            href={socialLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
          >
            <TwitterIcon className="w-5 h-5 fill-current" />
          </a>
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </div>
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} Ronroneo Felino. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
