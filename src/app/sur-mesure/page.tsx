import Image from 'next/image';
import { Beaker, Heart, Sparkles, Clock, Package } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

const steps = [
  {
    icon: Heart,
    numero: '01',
    titre: 'La consultation olfactive',
    description: 'Lors d\'un premier entretien d\'une heure, notre nez explore votre histoire personnelle, vos souvenirs olfactifs, vos préférences et vos aversions. Un portrait olfactif unique qui sera la base de votre création.',
  },
  {
    icon: Beaker,
    numero: '02',
    titre: 'L\'exploration des matières',
    description: 'Vous découvrez nos 200 matières premières d\'exception : absolus, huiles essentielles, muscs, résines. Guidé par notre expert, vous identifiez les accords qui vous touchent.',
  },
  {
    icon: Sparkles,
    numero: '03',
    titre: 'La composition',
    description: 'Notre parfumeur compose une première version de votre fragrance. Vous la testez, l\'affinez, proposez des ajustements. Un dialogue créatif intime jusqu\'à la formule parfaite.',
  },
  {
    icon: Clock,
    numero: '04',
    titre: 'La maturation',
    description: 'Votre parfum repose 72 heures pour que les matières se marient parfaitement. Un temps de silence nécessaire à la naissance d\'un jus accompli.',
  },
  {
    icon: Package,
    numero: '05',
    titre: 'La livraison',
    description: 'Vous récupérez votre flacon signé, accompagné de sa fiche de formule et d\'un certificat d\'unicité. Votre parfum, votre signature.',
  },
];

export default function SurMesurePage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-sand border-b border-[#DDDDE0] py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-terracotta text-sm tracking-widest uppercase mb-4">Une expérience unique</p>
            <h1
              className="text-5xl md:text-7xl text-brown-dark mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Votre parfum
              <em className="text-terracotta block">sur-mesure.</em>
            </h1>
            <p className="text-xl text-brown-medium leading-relaxed">
              Deux heures avec l&apos;un de nos nez pour créer la fragrance qui vous ressemble. Un processus intime, guidé par l&apos;écoute et la passion.
            </p>
          </div>
        </Container>
      </div>

      {/* Steps */}
      <Section>
        <Container>
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl text-brown-dark mb-4"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Le processus créatif
            </h2>
            <p className="text-brown-medium max-w-xl mx-auto">
              De la rencontre à la livraison, chaque étape est pensée pour créer une expérience mémorable.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-[#DDDDE0] hidden md:block" />
            <div className="space-y-12">
              {steps.map(({ icon: Icon, numero, titre, description }) => (
                <div key={numero} className="flex gap-8 md:items-start group">
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-16 h-16 rounded-full bg-cream border-2 border-[#DDDDE0] flex items-center justify-center group-hover:border-terracotta group-hover:bg-terracotta/5 transition-all duration-300">
                      <Icon size={22} className="text-terracotta" />
                    </div>
                  </div>
                  <div className="pt-3 flex-1">
                    <p className="text-xs text-brown-medium tracking-widest mb-1">{numero}</p>
                    <h3
                      className="text-2xl text-brown-dark mb-3"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {titre}
                    </h3>
                    <p className="text-brown-medium leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Le résultat */}
      <Section className="bg-sand">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-terracotta text-sm tracking-widest uppercase mb-4">Ce que vous obtenez</p>
              <h2
                className="text-4xl md:text-5xl text-brown-dark mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Un parfum unique,<br />
                <em>gravé à votre nom.</em>
              </h2>
              <ul className="space-y-4 mb-8">
                {[
                  'Un flacon de 50ml de votre création personnelle',
                  'La fiche de formule, pour reproduire votre jus',
                  'Un certificat d\'unicité signé par notre parfumeur',
                  'Un suivi pendant 6 mois pour ajustements',
                  'La possibilité de commander votre formule à vie',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-brown-medium">
                    <span className="text-terracotta mt-1 flex-shrink-0">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-6 p-6 bg-cream rounded-xl border border-[#DDDDE0]">
                <div>
                  <p className="text-sm text-brown-medium mb-1">À partir de</p>
                  <p className="text-3xl font-semibold text-brown-dark">290 €</p>
                </div>
                <div className="h-12 w-px bg-[#DDDDE0]" />
                <div>
                  <p className="text-sm text-brown-medium mb-1">Durée</p>
                  <p className="text-lg font-medium text-brown-dark">2h à 3h</p>
                </div>
              </div>
            </div>
            <div className="aspect-square relative rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1598662779094-110c2bad80b5?w=800&q=80&auto=format&fit=crop"
                alt="Expérience sur-mesure Osmé"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="bg-mediterranean text-cream">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <h2
              className="text-4xl md:text-5xl mb-6"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Prêt à composer votre parfum ?
            </h2>
            <p className="text-cream/80 mb-10 leading-relaxed">
              Prenez rendez-vous pour une consultation gratuite de 15 minutes. Nous répondons à toutes vos questions avant de vous lancer dans l&apos;aventure.
            </p>
            <Button href="/contact" variant="secondary" size="lg" className="border-cream text-cream hover:bg-cream hover:text-mediterranean">
              Prendre rendez-vous
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
