import { Container } from '@/components/ui/Container';

export const metadata = {
  title: 'Mentions légales — Osmé',
};

export default function MentionsLegalesPage() {
  return (
    <Container className="py-20 max-w-3xl">
      <h1
        className="text-4xl text-brown-dark mb-10"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        Mentions légales
      </h1>

      <div className="space-y-10 text-brown-medium leading-relaxed">
        <section>
          <h2 className="text-xl text-brown-dark font-medium mb-3">Éditeur du site</h2>
          <p>
            <strong>Osmé SAS</strong><br />
            12 rue des Auffes, 13007 Marseille<br />
            SIRET : 000 000 000 00000 (placeholder)<br />
            Email : contact@osme-marseille.fr<br />
            Tél : +33 4 91 00 00 00
          </p>
        </section>

        <section>
          <h2 className="text-xl text-brown-dark font-medium mb-3">Hébergement</h2>
          <p>
            Ce site est hébergé par Vercel Inc., 340 Pine Street Suite 701, San Francisco, California 94104.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-brown-dark font-medium mb-3">Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble du contenu de ce site (textes, images, visuels, logos) est la propriété exclusive d&apos;Osmé SAS, sauf mention contraire. Toute reproduction sans autorisation est interdite.
          </p>
        </section>

        <section id="cgv">
          <h2 className="text-xl text-brown-dark font-medium mb-3">Conditions Générales de Vente</h2>
          <p>
            Les présentes CGV s&apos;appliquent à toutes les ventes effectuées sur ce site. En passant commande, le client accepte les présentes conditions. Nos prix sont indiqués en euros TTC. Les commandes sont disponibles en click-and-collect uniquement, dans notre boutique de Marseille.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-brown-dark font-medium mb-3">Données personnelles (RGPD)</h2>
          <p>
            Les données collectées via nos formulaires sont utilisées uniquement pour répondre à vos demandes. Elles ne sont jamais partagées avec des tiers. Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données en nous contactant à contact@osme-marseille.fr.
          </p>
        </section>
      </div>
    </Container>
  );
}
