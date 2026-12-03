"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FacebookIcon } from '@/components/icons';

const navLinks = [
  { href: '/#inicio', label: 'Inicio' },
  { href: '/#modelos', label: 'Cotizador' },
  { href: '/#accesorios', label: 'Accesorios' },
  { href: '/#catalogo', label: 'Catálogo' },
  { href: '/#beneficios', label: 'Beneficios' },
  { href: '/#especificaciones', label: 'Ficha Técnica' },
  { href: '/#galeria', label: 'Galería' },
  { href: '/#testimonios', label: 'Testimonios' },
  { href: '/#nosotros', label: 'Nosotros' },
  { href: '/#clientes', label: 'Clientes' },
  { href: '/blog', label: 'Blog' },
  { href: '/#contacto', label: 'Contacto' },
];

const socials = (size: string) => (
  <>
    <a href="https://www.facebook.com/profile.php?id=100083655130654" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
      <FacebookIcon className={size} />
      <span className="sr-only">Facebook</span>
    </a>
    <a href="https://www.instagram.com/queretarodfac?igsh=dThoZGV1YzE4ZnV6" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
      <Instagram className={size} />
      <span className="sr-only">Instagram</span>
    </a>
  </>
);

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="py-4 px-4 md:px-8 border-b border-border/40 bg-background/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/dfac-logo-queretaro.png" alt="Logo DFAC Accesorios para Cimbra Querétaro" width={256} height={112} className="h-10 w-auto" />
          <span className="sr-only">DFAC Accesorios para Cimbras</span>
        </Link>
        <nav className="hidden xl:flex items-center gap-4">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/#contacto">Solicitar cotización</Link>
          </Button>
          <div className="flex gap-4 items-center">{socials('h-5 w-5')}</div>
          <Button onClick={() => setIsMenuOpen(!isMenuOpen)} variant="ghost" size="icon" className="xl:hidden" aria-label="Abrir menú">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="xl:hidden mt-4">
          <nav className="flex flex-col gap-4">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-foreground hover:text-primary transition-colors py-2">
                {link.label}
              </Link>
            ))}
            <Button asChild className="w-full mt-4">
              <Link href="/#contacto" onClick={() => setIsMenuOpen(false)}>Solicitar cotización</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
