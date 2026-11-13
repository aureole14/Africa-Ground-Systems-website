export interface Project {
  id: string;
  title: string;
  category: 'sport' | 'golf-equestre' | 'paysage' | 'environnement';
  categoryLabel: string;
  location: string;
  country: string;
  year: number;
  client: string;
  surface: string;
  description: string;
  technicalSpecs: string[];
  image: string;
  beforeImage?: string;
  afterImage?: string;
  impactHighlight?: string;
}

export const projectsData: Project[] = [
  {
    id: 'stade-olympique-multisports',
    title: 'Complexe Omnisports & Pelouse Hybride',
    category: 'sport',
    categoryLabel: 'Infrastructures sportives',
    location: 'Abidjan',
    country: 'Côte d’Ivoire',
    year: 2026,
    client: 'Collectivité territoriale & Maîtrise d’ouvrage publique',
    surface: '16 200 m²',
    description:
      'Conception et aménagement d’une pelouse hybride haute performance adaptée aux fortes chaleurs et précipitations tropicales, couplée à une piste d’athlétisme 8 couloirs aux normes World Athletics.',
    technicalSpecs: [
      'Substrat hybride avec renfort matriciel fibré',
      'Réseau de drainage sous-terrain à débit régulé (150 mm/h)',
      'Système d’arrosage automatisé à 24 arroseurs escamotables',
      'Piste synthétique en résine polyuréthane certifiée',
    ],
    image: 'https://images.pexels.com/photos/8138649/pexels-photo-8138649.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    beforeImage: 'https://images.pexels.com/photos/8194970/pexels-photo-8194970.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    afterImage: 'https://images.pexels.com/photos/8138649/pexels-photo-8138649.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    impactHighlight: 'Disponibilité du terrain 365 j/an sans rétention d’eau même après les pluies d’hivernage',
  },
  {
    id: 'jardins-resort-lagune',
    title: 'Aménagement Paysager & Éco-Resort Lagunaire',
    category: 'paysage',
    categoryLabel: 'Espaces paysagers d’exception',
    location: 'Assinie',
    country: 'Côte d’Ivoire',
    year: 2025,
    client: 'Groupe Hôtelier International',
    surface: '34 000 m²',
    description:
      'Création intégrale d’un écosystème paysager de standing, intégrant plus de 4 500 sujets végétaux indigènes issus de nos pépinières partenaires et un éclairage d’ambiance basse consommation.',
    technicalSpecs: [
      'Sélection variétale xérophile économe en eau de surface',
      'Modelage topographique créant des zones fraîches naturelles',
      'Goutte-à-goutte souterrain connecté piloté par sondes tensiométriques',
      'Stabilisation naturelle des berges par génie végétal',
    ],
    image: 'https://images.pexels.com/photos/38683460/pexels-photo-38683460.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    beforeImage: 'https://images.pexels.com/photos/35246303/pexels-photo-35246303.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    afterImage: 'https://images.pexels.com/photos/38683460/pexels-photo-38683460.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    impactHighlight: '-45% de consommation hydrique par rapport à un aménagement paysager conventionnel',
  },
  {
    id: 'restauration-sol-erosion',
    title: 'Génie Végétal & Lutte Anti-Érosive des Sols',
    category: 'environnement',
    categoryLabel: 'Environnement & Hydraulique',
    location: 'Région de Thiès',
    country: 'Sénégal',
    year: 2025,
    client: 'Programme de Réhabilitation Territoriale',
    surface: '12 hectares',
    description:
      'Stabilisation mécanique et biologique de talus dégradés soumis au ravinement pluvial intense. Implantation de fascines végétales, ensemencement hydraulique et régénération des sols vivants.',
    technicalSpecs: [
      'Hydro-ensemencement par matrice fibreuse biodégradable',
      'Ouvrages de ralentissement des écoulements et fascines vivantes',
      'Enrichissement biologique des sols par mycorhizes endémiques',
      'Surveillance agronomique avec capteurs d’humidité résiduelle',
    ],
    image: 'https://images.pexels.com/photos/31537320/pexels-photo-31537320.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    beforeImage: 'https://images.pexels.com/photos/8194970/pexels-photo-8194970.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    afterImage: 'https://images.pexels.com/photos/31537320/pexels-photo-31537320.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    impactHighlight: 'Arrêt complet du ravinement sur les axes mitoyens et retour de la couverture végétale en 4 mois',
  },
  {
    id: 'complexe-equestre-polo',
    title: 'Centre Équestre de Compétition & Carrières de Saut',
    category: 'golf-equestre',
    categoryLabel: 'Golf & Équestre',
    location: 'Dakar',
    country: 'Sénégal',
    year: 2026,
    client: 'Club Hippique & Promoteur Privé',
    surface: '28 500 m²',
    description:
      'Réalisation d’une carrière olympique de saut d’obstacles avec sol micro-sable fibré, manège couvert, rond de longe et paddocks sécurisés, avec réseau d’arrosage par submersion inversée (système de flux et reflux).',
    technicalSpecs: [
      'Sol équestre fibré haute résilience pour la sécurité articulaire des équidés',
      'Système hydraulique de nappe régulée évitant l’évaporation superficielle',
      'Clôtures en bois traité autoclave et lices de sécurité normées',
      'Allées cavalières stabilisées perméables aux eaux d’orage',
    ],
    image: 'https://images.pexels.com/photos/35246303/pexels-photo-35246303.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    impactHighlight: 'Praticabilité optimale par tous les temps et respect strict des standards vétérinaires',
  },
  {
    id: 'plateaux-sportifs-scolaires',
    title: 'Programme de Plateaux Multisports & Terrains de Proximité',
    category: 'sport',
    categoryLabel: 'Infrastructures sportives',
    location: 'Bouaké & San Pedro',
    country: 'Côte d’Ivoire',
    year: 2025,
    client: 'Fondation d’Éducation & Partenariat Municipal',
    surface: '8 400 m²',
    description:
      'Construction de 6 plateaux sportifs modulaires équipés (football à 5, basketball, handball, volleyball) avec résine amortissante certifiée contre les micro-traumatismes et éclairage solaire autonome.',
    technicalSpecs: [
      'Revêtement acrylique multicouche anti-glissance avec couche souple SBR',
      'Poteaux et paniers réglables galvanisés anti-corrosion marine',
      'Éclairage nocturne 100% autonome sur candélabres solaires LED',
      'Aménagement des abords paysagers et tribunes ombragées',
    ],
    image: 'https://images.pexels.com/photos/8194970/pexels-photo-8194970.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    impactHighlight: '+12 000 jeunes bénéficiaires au quotidien dans des conditions de sécurité certifiées',
  },
  {
    id: 'domaine-golfique-greens',
    title: 'Modelage & Rénovation de Parcours Golfique',
    category: 'golf-equestre',
    categoryLabel: 'Golf & Équestre',
    location: 'Saly Portudal',
    country: 'Sénégal',
    year: 2025,
    client: 'Domaine Hôtelier & Résidentiel de Golf',
    surface: '52 hectares',
    description:
      'Reprofilage complet des greens et fairways, réfection du réseau de drainage primaire et secondaire, introduction d’un mélange de graminées Paspalum résistant à la salinité des sols et de l’eau.',
    technicalSpecs: [
      'Gazon Paspalum vaginatum adapté à l’eau saumâtre et au littoral',
      'Système d’irrigation centralisé satellite à régulation hydrique',
      'Modelage des bunkers et des zones de transition paysagère',
      'Plantation de ceintures d’arbres brise-vent adaptés au vent d’harmattan',
    ],
    image: 'https://images.pexels.com/photos/38683460/pexels-photo-38683460.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    impactHighlight: 'Qualité de roulis professionnelle constante et réduction de 40% de l’eau douce requise',
  },
];
