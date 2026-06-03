'use client';

import { useState } from 'react';
import { Calendar, Clock, Users } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ateliers } from '@/data/ateliers';

export default function AteliersPage() {
  const [selectedAtelier, setSelectedAtelier] = useState<string | null>(null);
  const [form, setForm] = useState({ nom: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/reservation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, atelierId: selectedAtelier }),
    });
    setSubmitted(true);
  };

  return (
    <>
      <div className="bg-sand border-b border-[#EDE7D9] py-20">
        <Container>
          <p className="text-terracotta text-sm tracking-widest uppercase mb-3">Apprenez &amp; créez</p>
          <h1
            className="text-5xl md:text-6xl text-brown-dark mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Ateliers olfactifs
          </h1>
          <p className="text-brown-medium max-w-xl text-lg">
            Des expériences de parfumerie en petits groupes pour apprendre, créer et repartir avec votre propre jus.
          </p>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="space-y-8">
            {ateliers.map((atelier) => (
              <Card
                key={atelier.id}
                className={`overflow-hidden transition-all duration-300 ${selectedAtelier === atelier.id ? 'ring-2 ring-terracotta' : ''}`}
              >
                <div className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                          atelier.niveau === 'débutant'
                            ? 'bg-sage/10 text-sage'
                            : 'bg-mediterranean/10 text-mediterranean'
                        }`}>
                          {atelier.niveau}
                        </span>
                        {atelier.places_restantes <= 2 && (
                          <span className="text-xs bg-terracotta/10 text-terracotta px-3 py-1 rounded-full font-medium">
                            Dernières places !
                          </span>
                        )}
                        {atelier.places_restantes === atelier.places_total && (
                          <span className="text-xs bg-sage/10 text-sage px-3 py-1 rounded-full">
                            Nouvelles dates disponibles
                          </span>
                        )}
                      </div>
                      <h2
                        className="text-3xl text-brown-dark mb-3"
                        style={{ fontFamily: 'var(--font-serif)' }}
                      >
                        {atelier.titre}
                      </h2>
                      <p className="text-brown-medium leading-relaxed mb-6">{atelier.description}</p>

                      {/* Inclus */}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-brown-medium mb-3">Inclus</p>
                        <div className="flex flex-wrap gap-2">
                          {atelier.inclus.map((item) => (
                            <span key={item} className="text-xs bg-cream border border-[#EDE7D9] text-brown-dark px-3 py-1.5 rounded-full">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Aside info */}
                    <div className="md:w-56 flex-shrink-0">
                      <div className="bg-cream rounded-xl p-5 space-y-4">
                        <div className="flex items-center gap-3 text-sm text-brown-medium">
                          <Calendar size={16} className="text-terracotta flex-shrink-0" />
                          <span>
                            {new Date(atelier.date).toLocaleDateString('fr-FR', {
                              weekday: 'long',
                              day: 'numeric',
                              month: 'long',
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-brown-medium">
                          <Clock size={16} className="text-terracotta flex-shrink-0" />
                          <span>{atelier.duree}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-brown-medium">
                          <Users size={16} className="text-terracotta flex-shrink-0" />
                          <span>{atelier.places_restantes} / {atelier.places_total} places</span>
                        </div>
                        <div className="pt-3 border-t border-[#EDE7D9]">
                          <p className="text-2xl font-semibold text-brown-dark mb-3">{atelier.prix} €</p>
                          <button
                            onClick={() => setSelectedAtelier(atelier.id === selectedAtelier ? null : atelier.id)}
                            className={`w-full px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                              selectedAtelier === atelier.id
                                ? 'bg-mediterranean text-white'
                                : 'bg-terracotta text-white hover:bg-mediterranean'
                            }`}
                          >
                            {selectedAtelier === atelier.id ? 'Annuler' : 'Réserver cet atelier'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Inline reservation form */}
                  {selectedAtelier === atelier.id && !submitted && (
                    <div className="mt-8 pt-8 border-t border-[#EDE7D9]">
                      <h3
                        className="text-2xl text-brown-dark mb-6"
                        style={{ fontFamily: 'var(--font-serif)' }}
                      >
                        Réserver — {atelier.titre}
                      </h3>
                      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-brown-dark mb-2">Nom complet</label>
                          <input
                            type="text"
                            required
                            value={form.nom}
                            onChange={(e) => setForm({ ...form, nom: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-[#EDE7D9] bg-cream text-brown-dark focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                            placeholder="Votre nom"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-brown-dark mb-2">Email</label>
                          <input
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-[#EDE7D9] bg-cream text-brown-dark focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                            placeholder="votre@email.fr"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-brown-dark mb-2">Message (optionnel)</label>
                          <textarea
                            rows={3}
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-[#EDE7D9] bg-cream text-brown-dark focus:outline-none focus:ring-2 focus:ring-terracotta/30 resize-none"
                            placeholder="Questions, régime alimentaire, occasion spéciale..."
                          />
                        </div>
                        <div className="md:col-span-2">
                          <Button type="submit" variant="primary" size="md">
                            Confirmer la réservation
                          </Button>
                        </div>
                      </form>
                    </div>
                  )}

                  {selectedAtelier === atelier.id && submitted && (
                    <div className="mt-8 pt-8 border-t border-[#EDE7D9]">
                      <div className="text-center py-8">
                        <div className="text-4xl mb-4">✓</div>
                        <h3 className="text-2xl text-brown-dark mb-2" style={{ fontFamily: 'var(--font-serif)' }}>Réservation confirmée !</h3>
                        <p className="text-brown-medium">Vous allez recevoir un email de confirmation à {form.email}.</p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
