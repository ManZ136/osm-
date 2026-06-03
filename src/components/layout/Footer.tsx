import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { FooterNewsletter } from '@/components/ui/FooterNewsletter';

export function Footer() {
  return (
    <footer className="bg-brown-dark text-cream">
      <Container>
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/">
              <span
                className="text-3xl text-cream tracking-wide"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Osmé
              </span>
            </Link>
            <p className="mt-3 text-sm text-cream/70 leading-relaxed">
              Parfumerie de niche à Marseille.<br />
              Composez le parfum qui vous ressemble.
            </p>
            <div className="mt-5 flex gap-4">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-cream transition-colors"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>
              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-cream transition-colors"
                aria-label="TikTok"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.78a8.17 8.17 0 004.78 1.53V6.84a4.86 4.86 0 01-1.01-.15z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Collection */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-cream/50 mb-4">Collection</h3>
            <ul className="space-y-2 text-sm text-cream/70">
              <li><Link href="/parfums" className="hover:text-cream transition-colors">Tous les parfums</Link></li>
              <li><Link href="/parfums?famille=floral" className="hover:text-cream transition-colors">Floraux</Link></li>
              <li><Link href="/parfums?famille=boisé" className="hover:text-cream transition-colors">Boisés</Link></li>
              <li><Link href="/parfums?famille=oriental" className="hover:text-cream transition-colors">Orientaux</Link></li>
              <li><Link href="/parfums?famille=hespéridé" className="hover:text-cream transition-colors">Hespéridés</Link></li>
            </ul>
          </div>

          {/* Expériences */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-cream/50 mb-4">Expériences</h3>
            <ul className="space-y-2 text-sm text-cream/70">
              <li><Link href="/sur-mesure" className="hover:text-cream transition-colors">Sur-mesure</Link></li>
              <li><Link href="/ateliers" className="hover:text-cream transition-colors">Ateliers</Link></li>
              <li><Link href="/ateliers" className="hover:text-cream transition-colors">Réserver un atelier</Link></li>
            </ul>
          </div>

          {/* La Maison + Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-cream/50 mb-4">La Maison</h3>
            <ul className="space-y-2 text-sm text-cream/70 mb-6">
              <li><Link href="/la-maison" className="hover:text-cream transition-colors">Notre histoire</Link></li>
              <li><Link href="/contact" className="hover:text-cream transition-colors">Contact</Link></li>
            </ul>
            <address className="not-italic text-sm text-cream/60 space-y-1">
              <p>12 rue des Auffes, Endoume</p>
              <p>13007 Marseille</p>
              <p className="mt-2">Lun–Sam : 9h–19h</p>
              <p>
                <a href="mailto:contact@osme-marseille.fr" className="hover:text-cream transition-colors">
                  contact@osme-marseille.fr
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-cream/10 py-10">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg mb-1" style={{ fontFamily: 'var(--font-serif)' }}>La lettre olfactive</h3>
            <p className="text-sm text-cream/60 mb-4">Nouveautés, ateliers et secrets de parfumeur.</p>
            <FooterNewsletter />
          </div>
        </div>

        {/* Legal */}
        <div className="border-t border-cream/10 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-cream/40">
          <p>© 2026 Osmé — Parfumerie de niche. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link href="/mentions-legales" className="hover:text-cream/70 transition-colors">Mentions légales</Link>
            <Link href="/mentions-legales#cgv" className="hover:text-cream/70 transition-colors">CGV</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
