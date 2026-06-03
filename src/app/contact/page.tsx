'use client';

import { useState } from 'react';
import { MapPin, Clock, Mail, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Osmé — Parfumerie de niche',
  description: 'Parfumerie de niche à Marseille, quartier Endoume. Sélection rare, sur-mesure et ateliers.',
  url: 'https://osme-marseille.fr',
  telephone: '+33 4 91 00 00 00',
  email: 'contact@osme-marseille.fr',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '12 rue des Auffes',
    addressLocality: 'Marseille',
    addressRegion: 'Provence-Alpes-Côte d\'Azur',
    postalCode: '13007',
    addressCountry: 'FR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 43.2817,
    longitude: 5.3562,
  },
  openingHours: ['Mo-Sa 09:00-19:00'],
  priceRange: '€€€',
  image: 'https://osme-marseille.fr/og-image.jpg',
};

export default function ContactPage() {
  const [form, setForm] = useState({ nom: '', email: '', sujet: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <div className="bg-sand border-b border-[#DDDDE0] py-20">
        <Container>
          <p className="text-terracotta text-sm tracking-widest uppercase mb-3">Venez nous voir</p>
          <h1
            className="text-5xl md:text-6xl text-brown-dark mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Contact
          </h1>
          <p className="text-brown-medium max-w-xl text-lg">
            Pour une question, une réservation ou simplement passer nous dire bonjour — nous sommes là.
          </p>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info */}
            <div>
              <h2
                className="text-3xl text-brown-dark mb-8"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Nous trouver
              </h2>

              <div className="space-y-6 mb-10">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-terracotta" />
                  </div>
                  <div>
                    <p className="font-medium text-brown-dark">Adresse</p>
                    <p className="text-brown-medium">12 rue des Auffes</p>
                    <p className="text-brown-medium">13007 Marseille — Endoume</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-terracotta" />
                  </div>
                  <div>
                    <p className="font-medium text-brown-dark">Horaires</p>
                    <p className="text-brown-medium">Lundi – Samedi : 9h – 19h</p>
                    <p className="text-brown-medium">Fermé le dimanche</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-terracotta" />
                  </div>
                  <div>
                    <p className="font-medium text-brown-dark">Email</p>
                    <a href="mailto:contact@osme-marseille.fr" className="text-terracotta hover:underline">
                      contact@osme-marseille.fr
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-terracotta" />
                  </div>
                  <div>
                    <p className="font-medium text-brown-dark">Téléphone</p>
                    <a href="tel:+33491000000" className="text-terracotta hover:underline">
                      +33 4 91 00 00 00
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-xl overflow-hidden border border-[#DDDDE0] h-72">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2903.847!2d5.356!3d43.281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12c9c0b1!2sEndoume%2C+Marseille!5e0!3m2!1sfr!2sfr!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Osmé — 12 rue des Auffes, Marseille"
                />
              </div>
            </div>

            {/* Form */}
            <div>
              <h2
                className="text-3xl text-brown-dark mb-8"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Nous écrire
              </h2>

              {submitted ? (
                <div className="text-center py-16 bg-sand rounded-xl">
                  <div className="text-5xl mb-4">✓</div>
                  <h3 className="text-2xl text-brown-dark mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
                    Message envoyé !
                  </h3>
                  <p className="text-brown-medium">Nous vous répondrons sous 24h.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-brown-dark mb-2">Nom complet</label>
                    <input
                      type="text"
                      required
                      value={form.nom}
                      onChange={(e) => setForm({ ...form, nom: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#DDDDE0] bg-sand text-brown-dark focus:outline-none focus:ring-2 focus:ring-terracotta/30"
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
                      className="w-full px-4 py-3 rounded-xl border border-[#DDDDE0] bg-sand text-brown-dark focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                      placeholder="votre@email.fr"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brown-dark mb-2">Sujet</label>
                    <select
                      value={form.sujet}
                      onChange={(e) => setForm({ ...form, sujet: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#DDDDE0] bg-sand text-brown-dark focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                    >
                      <option value="">Choisir un sujet</option>
                      <option value="information">Information produit</option>
                      <option value="sur-mesure">Sur-mesure</option>
                      <option value="atelier">Atelier</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brown-dark mb-2">Message</label>
                    <textarea
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#DDDDE0] bg-sand text-brown-dark focus:outline-none focus:ring-2 focus:ring-terracotta/30 resize-none"
                      placeholder="Votre message..."
                    />
                  </div>
                  <Button type="submit" variant="primary" size="md" disabled={loading}>
                    {loading ? 'Envoi...' : 'Envoyer le message'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
