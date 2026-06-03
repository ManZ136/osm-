import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Star, MapPin, Users, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { parfums, createurs } from '@/data/parfums';
import { NewsletterForm } from '@/components/ui/NewsletterForm';
import { ateliers } from '@/data/ateliers';
import ScrollExpandMedia from '@/components/blocks/scroll-expansion-hero';

const pillars = [
  {
    icon: Sparkles,
    titre: 'Sélection rare',
    description: 'Chaque flacon a été choisi pour son caractère unique et son authenticité. Pas de grands groupes, seulement des artisans passionnés.',
  },
  {
    icon: Star,
    titre: 'Sur-mesure',
    description: 'Nos nez vous accompagnent pour créer une fragrance qui vous ressemble. Un processus intime et créatif.',
  },
  {
    icon: MapPin,
    titre: 'Ancrage local',
    description: 'Nous privilégions les créateurs du Sud, qui puisent dans la richesse olfactive de la Provence et de la Méditerranée.',
  },
  {
    icon: Users,
    titre: 'Communauté',
    description: "Ateliers, événements, rencontres avec les créateurs. Osmé est un lieu de vie autant qu'une boutique.",
  },
];

export default function HomePage() {
  const featuredCreateurs = createurs.slice(0, 3);
  const upcomingAteliers = ateliers.slice(0, 3);
  const featuredParfums = parfums.slice(0, 3);

  return (
    <>
      {/* Hero — scroll expansion avec intérieur de boutique */}
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="https://images.unsplash.com/photo-1615460549969-36fa19521a4f?w=1280&q=80&auto=format&fit=crop"
        bgImageSrc="https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=1920&q=80&auto=format&fit=crop"
        title="Osmé Marseille"
        date="Parfumerie de niche · Endoume"
        scrollToExpand="Faites défiler pour entrer"
        textBlend
      >
        {/* Contenu affiché après expansion complète */}
        <div className="max-w-3xl mx-auto text-center py-8">
          <p className="text-terracotta text-sm font-medium tracking-widest uppercase mb-6">
            Parfumerie de niche · Marseille Endoume
          </p>
          <h2
            className="text-4xl md:text-6xl text-brown-dark leading-tight mb-6"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Composez le parfum
            <em className="text-terracotta block">qui vous ressemble.</em>
          </h2>
          <p className="text-xl text-brown-medium leading-relaxed mb-10 max-w-xl mx-auto">
            Sélection de créateurs du Sud, créations sur-mesure et ateliers olfactifs au cœur d&apos;Endoume.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/parfums" variant="primary" size="lg">
              Découvrir la collection
            </Button>
            <Button href="/sur-mesure" variant="secondary" size="lg">
              Créer sur-mesure
            </Button>
          </div>
        </div>
      </ScrollExpandMedia>

      {/* Pillars */}
      <Section className="bg-sand">
        <Container>
          <div className="text-center mb-14">
            <h2
              className="text-4xl md:text-5xl text-brown-dark mb-4"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Notre philosophie
            </h2>
            <p className="text-brown-medium max-w-xl mx-auto">
              Chez Osmé, chaque parfum est une histoire. Nous croyons en la beauté des choses rares et authentiques.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map(({ icon: Icon, titre, description }) => (
              <div key={titre} className="text-center group">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-terracotta/10 text-terracotta mb-5 group-hover:bg-terracotta group-hover:text-white transition-all duration-300">
                  <Icon size={22} />
                </div>
                <h3
                  className="text-xl text-brown-dark mb-3"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {titre}
                </h3>
                <p className="text-brown-medium text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Créateurs du Sud */}
      <Section>
        <Container>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-terracotta text-sm tracking-widest uppercase mb-2">Artisans du territoire</p>
              <h2
                className="text-4xl md:text-5xl text-brown-dark"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Les créateurs du Sud
              </h2>
            </div>
            <Link
              href="/parfums"
              className="hidden md:flex items-center gap-2 text-sm text-brown-medium hover:text-terracotta transition-colors"
            >
              Voir tous <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCreateurs.map((createur) => (
              <Card key={createur.nom} className="overflow-hidden group hover:shadow-md transition-shadow duration-300">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={createur.image}
                    alt={createur.nom}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs text-sage font-medium tracking-widest uppercase mb-2">{createur.origine}</p>
                  <h3
                    className="text-2xl text-brown-dark mb-3"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {createur.nom}
                  </h3>
                  <p className="text-brown-medium text-sm leading-relaxed">{createur.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Sur-mesure teaser */}
      <Section className="bg-sand">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="aspect-square relative rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1615751072497-5f5169febe17?w=800&q=80&auto=format&fit=crop"
                alt="Atelier sur-mesure Osmé"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="text-terracotta text-sm tracking-widest uppercase mb-4">Une expérience unique</p>
              <h2
                className="text-4xl md:text-5xl text-brown-dark mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Votre parfum,<br />
                <em>composé à Marseille.</em>
              </h2>
              <p className="text-brown-medium leading-relaxed mb-4">
                Un rendez-vous de deux heures avec l&apos;un de nos nez experts. Vous explorez, vous sentez, vous choisissez. Et vous repartez avec un parfum qui n&apos;existe qu&apos;en un exemplaire : le vôtre.
              </p>
              <p className="text-brown-medium leading-relaxed mb-8">
                Un processus guidé par l&apos;écoute et la curiosité, sans jargon ni pression. Juste vous, votre histoire, et 200 matières premières exceptionnelles.
              </p>
              <Button href="/sur-mesure" variant="primary" size="lg">
                En savoir plus
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Ateliers preview */}
      <Section>
        <Container>
          <div className="text-center mb-14">
            <p className="text-terracotta text-sm tracking-widest uppercase mb-2">Apprenez &amp; créez</p>
            <h2
              className="text-4xl md:text-5xl text-brown-dark mb-4"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Prochains ateliers
            </h2>
            <p className="text-brown-medium max-w-xl mx-auto">
              Des workshops intimes pour découvrir les secrets de la parfumerie en bonne compagnie.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {upcomingAteliers.map((atelier) => (
              <Card key={atelier.id} className="p-6 flex flex-col gap-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-start justify-between">
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                    atelier.niveau === 'débutant'
                      ? 'bg-sage/10 text-sage'
                      : 'bg-mediterranean/10 text-mediterranean'
                  }`}>
                    {atelier.niveau}
                  </span>
                  <span className="text-xs text-brown-medium">
                    {atelier.places_restantes} place{atelier.places_restantes > 1 ? 's' : ''} restante{atelier.places_restantes > 1 ? 's' : ''}
                  </span>
                </div>
                <div>
                  <h3
                    className="text-xl text-brown-dark mb-2"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {atelier.titre}
                  </h3>
                  <p className="text-brown-medium text-sm leading-relaxed line-clamp-3">{atelier.description}</p>
                </div>
                <div className="mt-auto pt-2 border-t border-[#EDE7D9] flex items-center justify-between">
                  <div>
                    <p className="text-xs text-brown-medium">
                      {new Date(atelier.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })} · {atelier.duree}
                    </p>
                    <p className="text-lg font-semibold text-brown-dark">{atelier.prix} €</p>
                  </div>
                  <Button href="/ateliers" variant="ghost" size="sm">
                    Réserver
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button href="/ateliers" variant="secondary" size="md">
              Tous les ateliers
            </Button>
          </div>
        </Container>
      </Section>

      {/* Endoume section */}
      <Section className="bg-mediterranean text-cream">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-cream/60 text-sm tracking-widest uppercase mb-4">Marseille · 13007</p>
              <h2
                className="text-4xl md:text-5xl mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Au cœur d&apos;Endoume,<br />
                <em>face à la Méditerranée.</em>
              </h2>
              <p className="text-cream/80 leading-relaxed mb-4">
                Osmé est née dans ce quartier secret de Marseille, entre les calanques et le Vieux-Port. Un endroit qui inspire la création, baigné de lumière et de sel.
              </p>
              <p className="text-cream/80 leading-relaxed mb-8">
                Notre boutique est un espace de sérénité où les sens s&apos;éveillent. Un jardin olfactif au cœur de la ville.
              </p>
              <Button href="/la-maison" variant="secondary" size="md" className="border-cream text-cream hover:bg-cream hover:text-mediterranean">
                Notre histoire
              </Button>
            </div>
            <div className="aspect-square relative rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop"
                alt="Marseille Endoume calanques"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Newsletter */}
      <Section className="bg-sand">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-terracotta text-sm tracking-widest uppercase mb-3">Restez informé</p>
            <h2
              className="text-4xl md:text-5xl text-brown-dark mb-4"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              La lettre olfactive
            </h2>
            <p className="text-brown-medium mb-8">
              Nouveautés, ateliers, portraits de créateurs et secrets de parfumeur. Une fois par mois, dans votre boîte mail.
            </p>
            <NewsletterForm />
          </div>
        </Container>
      </Section>

      {/* Featured collection teaser */}
      <Section>
        <Container>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-terracotta text-sm tracking-widest uppercase mb-2">Sélection du moment</p>
              <h2
                className="text-4xl md:text-5xl text-brown-dark"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Collection phare
              </h2>
            </div>
            <Link
              href="/parfums"
              className="hidden md:flex items-center gap-2 text-sm text-brown-medium hover:text-terracotta transition-colors"
            >
              Toute la collection <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredParfums.map((parfum) => (
              <Link key={parfum.id} href={`/parfums/${parfum.slug}`} className="group">
                <Card className="overflow-hidden">
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={parfum.image}
                      alt={parfum.nom}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-terracotta font-medium tracking-wide capitalize">{parfum.famille}</span>
                      {parfum.origine_sud && (
                        <span className="text-xs bg-sage/10 text-sage px-2 py-0.5 rounded-full">Sud</span>
                      )}
                    </div>
                    <h3
                      className="text-xl text-brown-dark mb-1"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {parfum.nom}
                    </h3>
                    <p className="text-sm text-brown-medium mb-3">{parfum.createur}</p>
                    <p className="font-semibold text-brown-dark">{parfum.prix} €</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
