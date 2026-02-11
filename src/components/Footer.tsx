import Link from 'next/link';
import { PawPrint, Mail, Phone, MapPin } from 'lucide-react';
import { socialLinks, footerNavLinks } from '@/lib/data';
import { TwitterIcon } from './icons/twitter-icon';
import { Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-background-dark border-t border-primary/10 pt-16 pb-8 mt-16">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                            <PawPrint className="text-white h-5 w-5" />
                        </div>
                        <span className="text-lg font-extrabold tracking-tight dark:text-white uppercase">Ronroneo <span className="text-primary font-normal">Felino</span></span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                        Dedicados al rescate, rehabilitación y adopción responsable de gatos en situación de abandono.
                    </p>
                    <div className="flex gap-4">
                        <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all">
                            <TwitterIcon className="w-5 h-5 fill-current" />
                        </a>
                        <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all">
                           <Instagram className="w-5 h-5" />
                        </a>
                        <a href={socialLinks.email} className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all">
                            <Mail className="w-5 h-5" />
                        </a>
                    </div>
                </div>
                {footerNavLinks.map(section => (
                    <div key={section.title}>
                        <h4 className="font-bold mb-6 text-slate-900 dark:text-white">{section.title}</h4>
                        <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400 font-medium">
                            {section.links.map(link => (
                                <li key={link.label}>
                                    <Link href={link.href} className="hover:text-primary">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
                 <div>
                    <h4 className="font-bold mb-6 text-slate-900 dark:text-white">Contacto</h4>
                    <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400 font-medium">
                        <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Ciudad de México, MX</li>
                        <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> hola@ronroneofelino.org</li>
                        <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +52 (55) 1234-5678</li>
                    </ul>
                </div>
            </div>
            <div className="pt-8 border-t border-slate-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium uppercase tracking-widest">
                <span>© {new Date().getFullYear()} Ronroneo Felino AC. Todos los derechos reservados.</span>
                <div className="flex gap-6">
                    <Link href="/privacy" className="hover:text-primary">Privacidad</Link>
                    <Link href="/terms" className="hover:text-primary">Términos</Link>
                    <Link href="/cookies" className="hover:text-primary">Cookies</Link>
                </div>
            </div>
        </div>
    </footer>
  );
}
