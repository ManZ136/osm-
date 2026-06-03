'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const navLinks = [
  { label: 'Collection', href: '/parfums' },
  { label: 'Sur-mesure', href: '/sur-mesure' },
  { label: 'Ateliers', href: '/ateliers' },
  { label: 'La Maison', href: '/la-maison' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-[#EDE7D9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span
              className="text-3xl md:text-4xl text-brown-dark tracking-wide"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Osmé
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-brown-medium hover:text-brown-dark transition-colors duration-200 text-sm font-medium tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex">
            <Button href="/ateliers" variant="primary" size="sm">
              Réserver
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-brown-dark"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-cream border-t border-[#EDE7D9] px-4 pb-6">
          <nav className="flex flex-col gap-1 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-brown-dark py-3 text-base font-medium border-b border-[#EDE7D9] hover:text-terracotta transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <Button href="/ateliers" variant="primary" size="md" className="w-full">
                Réserver
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
