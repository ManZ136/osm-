'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { parfums, Famille } from '@/data/parfums';

const familles: (Famille | 'tous')[] = ['tous', 'floral', 'boisé', 'hespéridé', 'oriental', 'musqué'];

const familleLabels: Record<string, string> = {
  tous: 'Tous',
  floral: 'Floraux',
  boisé: 'Boisés',
  hespéridé: 'Hespéridés',
  oriental: 'Orientaux',
  musqué: 'Musqués',
};

export default function ParfumsPage() {
  const [selectedFamille, setSelectedFamille] = useState<Famille | 'tous'>('tous');

  const filtered = selectedFamille === 'tous'
    ? parfums
    : parfums.filter((p) => p.famille === selectedFamille);

  return (
    <>
      <div className="bg-sand border-b border-[#DDDDE0] py-16">
        <Container>
          <p className="text-terracotta text-sm tracking-widest uppercase mb-3">Notre sélection</p>
          <h1
            className="text-5xl md:text-6xl text-brown-dark mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            La Collection
          </h1>
          <p className="text-brown-medium max-w-xl">
            Une sélection exigeante de parfums de niche, choisis pour leur caractère et leur authenticité. Des créateurs indépendants qui réinventent l&apos;olfaction.
          </p>
        </Container>
      </div>

      <Section>
        <Container>
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {familles.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFamille(f)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                  selectedFamille === f
                    ? 'bg-terracotta text-white'
                    : 'bg-sand border border-[#DDDDE0] text-brown-medium hover:border-terracotta hover:text-terracotta'
                }`}
              >
                {familleLabels[f]}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((parfum) => (
              <Link key={parfum.id} href={`/parfums/${parfum.slug}`} className="group">
                <Card className="overflow-hidden h-full flex flex-col hover:shadow-md transition-shadow duration-300">
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={parfum.image}
                      alt={parfum.nom}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-terracotta font-medium tracking-wide capitalize">{parfum.famille}</span>
                      {parfum.origine_sud && (
                        <span className="text-xs bg-sage/10 text-sage px-2 py-0.5 rounded-full">Créateur du Sud</span>
                      )}
                    </div>
                    <h2
                      className="text-xl text-brown-dark mb-1 group-hover:text-terracotta transition-colors"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {parfum.nom}
                    </h2>
                    <p className="text-sm text-brown-medium mb-3">{parfum.createur}</p>
                    <p className="text-sm text-brown-medium leading-relaxed line-clamp-2 mb-4 flex-1">
                      {parfum.description}
                    </p>
                    <div className="mt-auto pt-3 border-t border-[#DDDDE0] flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-brown-dark">{parfum.prix} €</span>
                        <span className="text-xs text-brown-medium ml-2">{parfum.contenance} ml</span>
                      </div>
                      <span className="text-xs text-terracotta group-hover:underline">Découvrir →</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-brown-medium">
              <p className="text-xl" style={{ fontFamily: 'var(--font-serif)' }}>Aucun parfum dans cette famille pour le moment.</p>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
