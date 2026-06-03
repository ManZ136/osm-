export type Niveau = 'débutant' | 'intermédiaire';

export interface Atelier {
  id: string;
  slug: string;
  titre: string;
  date: string;
  duree: string;
  prix: number;
  places_total: number;
  places_restantes: number;
  description: string;
  niveau: Niveau;
  inclus: string[];
}

export const ateliers: Atelier[] = [
  {
    id: '1',
    slug: 'initiation-parfumerie',
    titre: 'Initiation à la parfumerie',
    date: '2026-06-14',
    duree: '2h30',
    prix: 95,
    places_total: 8,
    places_restantes: 3,
    description: 'Découvrez les bases de la parfumerie lors de cet atelier convivial. Vous apprendrez à identifier les familles olfactives, à lire un sillage et à composer votre premier accord personnel guidé par nos experts.',
    niveau: 'débutant',
    inclus: ['Matériel de création', 'Flacon 10ml de votre création', 'Livret pédagogique', 'Dégustation de thé et douceurs'],
  },
  {
    id: '2',
    slug: 'accord-floral-mediterraneen',
    titre: 'Accord floral méditerranéen',
    date: '2026-06-21',
    duree: '3h',
    prix: 130,
    places_total: 6,
    places_restantes: 5,
    description: 'Plongez dans l\'univers des floraux méditerranéens : rose de Grasse, jasmin, fleur d\'oranger... Vous composerez un accord floral personnalisé en travaillant avec des absolus et des matières naturelles d\'exception.',
    niveau: 'débutant',
    inclus: ['Accès à la palette de 80 matières naturelles', 'Flacon 30ml de votre création', 'Fiche de formule', 'Verre de rosé provençal'],
  },
  {
    id: '3',
    slug: 'les-bois-de-provence',
    titre: 'Les bois de Provence',
    date: '2026-07-05',
    duree: '2h30',
    prix: 110,
    places_total: 8,
    places_restantes: 8,
    description: 'Explorez la richesse des matières boisées de notre région : cèdre, genévrier, pin maritime, chêne... Un atelier ancré dans le territoire provençal pour créer un parfum boisé à votre image.',
    niveau: 'débutant',
    inclus: ['Matériel de création', 'Flacon 15ml', 'Promenade sensorielle en garrigue virtuelle', 'Livret illustré'],
  },
  {
    id: '4',
    slug: 'perfumeur-pour-un-jour',
    titre: 'Parfumeur pour un jour',
    date: '2026-07-12',
    duree: '4h',
    prix: 195,
    places_total: 4,
    places_restantes: 2,
    description: 'Une expérience exclusive et immersive pour ceux qui souhaitent aller plus loin. Vous travaillerez comme un véritable parfumeur : pyramide olfactive, équilibre des matières, dilution et ajustements. Vous repartez avec un vrai jus.',
    niveau: 'intermédiaire',
    inclus: ['Accès illimité à la palette de 150 matières', 'Flacon 50ml de votre création', 'Consultation individuelle avec notre nez', 'Repas du midi inclus', 'Certificat de création'],
  },
  {
    id: '5',
    slug: 'sur-mesure-duo',
    titre: 'Atelier sur-mesure en duo',
    date: '2026-07-19',
    duree: '3h',
    prix: 160,
    places_total: 2,
    places_restantes: 1,
    description: 'Créez ensemble un parfum commun ou deux fragrances complémentaires. Un moment privilégié pour les couples, les amis ou les familles qui souhaitent partager une expérience olfactive unique et intime.',
    niveau: 'débutant',
    inclus: ['Pour 2 personnes', '2 flacons 20ml', 'Photos souvenir', 'Accord mets et fragrances', 'Boissons offertes'],
  },
];
