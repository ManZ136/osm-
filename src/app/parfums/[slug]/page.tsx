import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { parfums } from '@/data/parfums';

export async function generateStaticParams() {
  return parfums.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const parfum = parfums.find((p) => p.slug === slug);
  if (!parfum) return {};
  return {
    title: `${parfum.nom} — ${parfum.createur} · Osmé`,
    description: parfum.description,
  };
}

export default async function ParfumDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const parfum = parfums.find((p) => p.slug === slug);

  if (!parfum) notFound();

  const sameCreateur = parfums.filter(
    (p) => p.createur === parfum.createur && p.id !== parfum.id
  );

  return (
    <>
      <div className="bg-sand border-b border-[#DDDDE0]">
        <Container className="py-4">
          <nav className="text-sm text-brown-medium flex gap-2 items-center">
            <Link href="/" className="hover:text-terracotta transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/parfums" className="hover:text-terracotta transition-colors">Collection</Link>
            <span>/</span>
            <span className="text-brown-dark">{parfum.nom}</span>
          </nav>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Image */}
          <div className="aspect-square relative rounded-xl overflow-hidden bg-sand">
            <Image
              src={parfum.image}
              alt={parfum.nom}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs text-terracotta font-medium tracking-widest uppercase capitalize">{parfum.famille}</span>
              {parfum.origine_sud && (
                <span className="text-xs bg-sage/10 text-sage px-3 py-1 rounded-full">Créateur du Sud</span>
              )}
            </div>
            <h1
              className="text-5xl md:text-6xl text-brown-dark mb-2 leading-tight"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {parfum.nom}
            </h1>
            <p className="text-lg text-brown-medium mb-6">par {parfum.createur}</p>

            <p className="text-brown-medium leading-relaxed mb-8 text-base">
              {parfum.description}
            </p>

            {/* Pyramid */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-brown-medium mb-3">Notes de tête</h3>
                <div className="flex flex-wrap gap-1.5">
                  {parfum.notes_tete.map((note) => (
                    <span key={note} className="text-xs bg-cream border border-[#DDDDE0] text-brown-dark px-2 py-1 rounded-full">
                      {note}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-brown-medium mb-3">Notes de cœur</h3>
                <div className="flex flex-wrap gap-1.5">
                  {parfum.notes_coeur.map((note) => (
                    <span key={note} className="text-xs bg-cream border border-[#DDDDE0] text-brown-dark px-2 py-1 rounded-full">
                      {note}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-brown-medium mb-3">Notes de fond</h3>
                <div className="flex flex-wrap gap-1.5">
                  {parfum.notes_fond.map((note) => (
                    <span key={note} className="text-xs bg-cream border border-[#DDDDE0] text-brown-dark px-2 py-1 rounded-full">
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Price & CTA */}
            <div className="flex items-center justify-between py-6 border-t border-[#DDDDE0] mb-6">
              <div>
                <span className="text-3xl font-semibold text-brown-dark">{parfum.prix} €</span>
                <span className="text-brown-medium ml-2">{parfum.contenance} ml</span>
              </div>
            </div>

            <Button href="/contact" variant="primary" size="lg">
              Réserver en click-and-collect
            </Button>
            <p className="text-xs text-brown-medium mt-3 text-center">
              Disponible en boutique · 12 rue des Auffes, Marseille 13007
            </p>
          </div>
        </div>

        {/* Same creator */}
        {sameCreateur.length > 0 && (
          <div>
            <h2
              className="text-3xl text-brown-dark mb-8"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Du même créateur
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {sameCreateur.map((p) => (
                <Link key={p.id} href={`/parfums/${p.slug}`} className="group">
                  <Card className="overflow-hidden hover:shadow-md transition-shadow duration-300">
                    <div className="aspect-square relative overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.nom}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-xs text-terracotta capitalize">{p.famille}</span>
                      <h3
                        className="text-xl text-brown-dark mt-1 group-hover:text-terracotta transition-colors"
                        style={{ fontFamily: 'var(--font-serif)' }}
                      >
                        {p.nom}
                      </h3>
                      <p className="text-sm text-brown-medium mt-1">{p.prix} € · {p.contenance} ml</p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </>
  );
}
