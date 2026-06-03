import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

const valeurs = [
  {
    titre: 'L\'authenticité',
    description: 'Nous ne sélectionnons que des parfumeurs indépendants qui travaillent avec des matières premières d\'exception. Pas de compromis sur la qualité.',
  },
  {
    titre: 'Le territoire',
    description: 'La Provence, la Méditerranée, Marseille et ses calanques sont au cœur de notre identité. Nous valorisons les créateurs du Sud qui puisent dans leur terroir.',
  },
  {
    titre: 'La transmission',
    description: 'Nos ateliers et nos consultations sont des actes de partage. Nous croyons que la parfumerie est un art qui s\'apprend, se vit et se transmet.',
  },
  {
    titre: 'L\'intimité',
    description: 'Osmé est une boutique à taille humaine. Chaque client est reçu avec attention. La relation avec nos créateurs est directe et sincère.',
  },
];

export default function LaMaisonPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-sand border-b border-[#DDDDE0] py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-terracotta text-sm tracking-widest uppercase mb-4">Notre histoire</p>
            <h1
              className="text-5xl md:text-7xl text-brown-dark mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              La Maison Osmé
            </h1>
            <p className="text-xl text-brown-medium leading-relaxed">
              Née d&apos;un amour pour les parfums rares et d&apos;un attachement profond à Marseille, Osmé est une parfumerie de niche qui célèbre la création indépendante.
            </p>
          </div>
        </Container>
      </div>

      {/* Story */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-20">
            <div>
              <h2
                className="text-4xl md:text-5xl text-brown-dark mb-6"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Née à Marseille,<br />
                <em>pour la beauté du geste.</em>
              </h2>
              <div className="space-y-4 text-brown-medium leading-relaxed">
                <p>
                  Tout a commencé par une passion dévorante pour les fragrances qui racontent une histoire. Pas les parfums de masse aux formules standardisées, mais les jus vivants, imparfaits et magnifiques des artisans parfumeurs.
                </p>
                <p>
                  Osmé a ouvert ses portes en 2021 dans le quartier d&apos;Endoume, cet enclave secrète de Marseille où le mistral porte les senteurs de garrigue jusqu&apos;à la mer. Un endroit qui inspire la création.
                </p>
                <p>
                  Aujourd&apos;hui, notre boutique accueille une sélection de 60 créateurs et propose des expériences sur-mesure et des ateliers olfactifs pour transmettre l&apos;amour de la parfumerie.
                </p>
              </div>
            </div>
            <div className="aspect-[4/5] relative rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80&auto=format&fit=crop"
                alt="Baptiste Durel, fondateur d'Osmé"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Endoume */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="aspect-[4/3] relative rounded-xl overflow-hidden lg:order-first">
              <Image
                src="https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80&auto=format&fit=crop"
                alt="Quartier d'Endoume, Marseille"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="text-terracotta text-sm tracking-widest uppercase mb-3">Notre quartier</p>
              <h2
                className="text-4xl md:text-5xl text-brown-dark mb-6"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Endoume,<br />
                <em>le jardin secret de Marseille.</em>
              </h2>
              <div className="space-y-4 text-brown-medium leading-relaxed">
                <p>
                  Endoume est l&apos;un des quartiers les plus préservés de Marseille. Perché entre les calanques et la Corniche, il dégage une atmosphère de village provençal en pleine ville.
                </p>
                <p>
                  Ses ruelles, ses marchés, ses terrasses ombragées — tout ici invite à la lenteur et à la contemplation. C&apos;est cet esprit que nous avons voulu insuffler dans Osmé.
                </p>
                <p>
                  Un lieu où le temps s&apos;étire, où les sens s&apos;éveillent, où l&apos;on prend le temps de se reconnecter à l&apos;essentiel.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section className="bg-sand">
        <Container>
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl text-brown-dark mb-4"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Ce en quoi nous croyons
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {valeurs.map(({ titre, description }) => (
              <div key={titre} className="p-8 bg-cream rounded-xl border border-[#DDDDE0]">
                <h3
                  className="text-2xl text-brown-dark mb-3"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {titre}
                </h3>
                <p className="text-brown-medium leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
