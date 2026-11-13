export interface SubExpertise {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  technologies: string[];
  applications: string[];
}

export type ExpertisePoleId = 'sport' | 'paysage-environnement' | 'materiels-equipements';

export interface ExpertisePole {
  id: ExpertisePoleId;
  eyebrow: string;
  title: string;
  headline: string;
  description: string;
  subExpertises: SubExpertise[];
  image: string;
}

export const expertisesData: ExpertisePole[] = [
  {
    id: 'sport',
    eyebrow: 'Pôle 01',
    title: 'Infrastructures sportives',
    headline: 'Concevoir et réaliser des terrains sportifs de classe internationale adaptés au climat africain.',
    description:
      'Du terrain de football de compétition aux plateaux multisports scolaires, AGS intervient sur toute la chaîne de valeur : terrassement de précision, ingénierie de drainage, sélection des surfaces les plus performantes (naturelles, synthétiques, hybrides et FiberSoil) et pose d’équipements homologués.',
    image: 'https://images.pexels.com/photos/8138649/pexels-photo-8138649.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    subExpertises: [
      {
        id: 'terrains-de-sport',
        title: 'Terrains de sport & Pistes d’athlétisme',
        tagline: 'Pelouses naturelles, synthétiques de pointe et technologies hybrides',
        description:
          'Réalisation de terrains de grands jeux homologués (football, rugby) et de pistes d’athlétisme répondant aux normes internationales (FIFA Quality Pro, World Athletics). Maîtrise des sols sportifs sous fortes chaleurs et régimes de mousson.',
        features: [
          'Surface engazonnée naturelle sur substrat drainant spécifique',
          'Surfaces synthétiques avec remplissage écologique (liège, sable enrobé)',
          'Solutions hybrides de renfort racinaire (gazon naturel cousu ou matriciel)',
          'Technologie FiberSoil pour une stabilité mécanique et une souplesse incomparables',
          'Pistes d’athlétisme en résine polyuréthane multicouche imperméable ou poreuse',
        ],
        technologies: ['FiberSoil', 'Gazon Hybride', 'Drainage fente de suintement', 'Arrosage sectorisé'],
        applications: ['Stades nationaux', 'Centres de formation', 'Complexes universitaires', 'Clubs professionnels'],
      },
      {
        id: 'plateaux-multisports',
        title: 'Plateaux multisports & Aires de jeux',
        tagline: 'Espaces sportifs polyvalents, durables et sécurisés pour les collectivités',
        description:
          'Aménagement d’équipements de proximité conçus pour une utilisation intensive par tous les publics : football à 5, basketball, handball, tennis et aires de jeux pour enfants conformes aux exigences de sécurité.',
        features: [
          'Revêtements amortissants en résine acrylique ou dalles polypropylène clipsables',
          'Traçages précis et pérennes multi-lignes conformes aux fédérations',
          'Clôtures pare-ballons renforcées et traitement anti-corrosion tropicale',
          'Éclairage nocturne LED basse consommation et solutions solaires autonomes',
        ],
        technologies: ['Résines élastomères', 'Sous-couches SBR souples', 'Poteaux galvanisés à chaud'],
        applications: ['Établissements scolaires', 'Quartiers urbains', 'Complexes municipaux', 'Éco-quartiers'],
      },
      {
        id: 'complexes-golfiques',
        title: 'Complexes golfiques',
        tagline: 'Modelage, ingénierie de drainage et engazonnement de parcours d’exception',
        description:
          'Création et rénovation de parcours de golf 9 et 18 trous, compacts et practices. AGS apporte un savoir-faire complet pour façonner les reliefs, structurer les bunkers et garantir un roulis parfait sur les greens.',
        features: [
          'Terrassement de précision et modelage des fairways, greens et tees',
          'Réseaux de drainage primaire et d’évacuation des eaux pluviales',
          'Systèmes d’irrigation informatisés avec gestion de l’eau brute ou recyclée',
          'Sélection de graminées adaptées (Bermuda, Paspalum vaginatum résistant au sel)',
        ],
        technologies: ['Topographie GPS 3D', 'Irrigation satellite centralisée', 'Paspalum & Bermudagrass'],
        applications: ['Resorts hôteliers', 'Domaines résidentiels golfiques', 'Clubs et académies de golf'],
      },
      {
        id: 'complexes-hippiques',
        title: 'Complexes hippiques, équestres & polo',
        tagline: 'Sols équestres de haute technicité protégeant la santé du cheval',
        description:
          'Conception d’installations équestres complètes destinées à la course, au saut d’obstacles et aux loisirs : pistes d’entraînement, hippodromes, carrières de compétition, manèges, ronds de longe et paddocks.',
        features: [
          'Pistes de trot et de galop en sable calibré avec pente et dévers maîtrisés',
          'Carrières de concours en sable micro-siliceux additionné de fibres géotextiles',
          'Systèmes de régulation hygrométrique sub-irriguée (système de flux/reflux)',
          'Manèges couverts, marcheurs automatiques et ronds d’Havrincourt sécurisés',
        ],
        technologies: ['Sables fibrés haute densité', 'Sub-irrigation par nappe régulée', 'Lices de sécurité'],
        applications: ['Hippodromes', 'Écuries de saut & dressage', 'Clubs de polo', 'Haras d’élevage'],
      },
    ],
  },
  {
    id: 'paysage-environnement',
    eyebrow: 'Pôle 02',
    title: 'Paysage & Environnement',
    headline: 'Sublimer les espaces vivants et restaurer les écosystèmes naturels africains.',
    description:
      'Parce que le sol est un patrimoine précieux, AGS développe une approche agro-écologique qui valorise la flore locale, protège les nappes phréatiques et crée des ambiances végétales d’exception pour les complexes hôteliers, résidences et grands projets territoriaux.',
    image: 'https://images.pexels.com/photos/38683460/pexels-photo-38683460.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    subExpertises: [
      {
        id: 'pepiniere-genie-vegetal',
        title: 'Pépinière & Génie végétal',
        tagline: 'Production, acclimatation et mise en œuvre d’espèces végétales résilientes',
        description:
          'Sélection rigoureuse d’espèces locales adaptées aux contraintes hydriques et pédoclimatiques d’Afrique de l’Ouest et centrale. Capacité de fourniture et de transplantation de sujets d’ombrage, de palmiers et d’arbustes remarquables.',
        features: [
          'Sélection variétale privilégiant la biodiversité indigène et la sobriété hydrique',
          'Fourniture de sujets adultes et semi-adultes conditionnés pour une reprise rapide',
          'Plantations massives et techniques d’amendement organique des sols sableux ou latéritiques',
          'Accompagnement et contrat de garantie de reprise végétale',
        ],
        technologies: ['Mycorhization des racines', 'Hydro-rétenteurs biodégradables', 'Paillage organique'],
        applications: ['Aménagements autoroutiers', 'Parcs hôteliers', 'Campus et sièges d’entreprises'],
      },
      {
        id: 'rehabilitation-revegetalisation',
        title: 'Réhabilitation & Revégétalisation',
        tagline: 'Restauration des sols dégradés et lutte contre l’érosion',
        description:
          'Interventions d’ingénierie écologique sur sites industriels, carrières, talus routiers et berges déstabilisées. Mise en place de techniques douces pour freiner le ravinement et recréer un sol vivant.',
        features: [
          'Hydro-ensemencement par projection mécanique de graines, engrais et liants biologiques',
          'Fascinage, clayonnages vivants et géotextiles anti-érosion en fibres de coco',
          'Reboisement compensatoire et corridors écologiques',
          'Stabilisation des dunes littorales et fixation des sols sableux',
        ],
        technologies: ['Hydro-mulching', 'Bio-géotextiles de coco', 'Ouvrages de soutènement végétalisé'],
        applications: ['Sites miniers et carriers', 'Talus d’infrastructures routières', 'Zones côtières fragilisées'],
      },
      {
        id: 'espaces-paysagers-exception',
        title: 'Espaces paysagers d’exception',
        tagline: 'Architecture du paysage pour l’hôtellerie de luxe, les résidences et les villes',
        description:
          'Conception sur-mesure et réalisation de parcs, jardins contemporains et abords prestigieux. Une vision où la beauté esthétique s’associe à la rigueur technique du terrassement, de l’éclairage nocturne et de l’arrosage.',
        features: [
          'Étude paysagère et modélisation des perspectives et ambiances végétales',
          'Terrassement paysager, création de reliefs doux, de cascades et pièces d’eau',
          'Arrosage automatique intelligent piloté par capteurs météo et hygrométrie',
          'Éclairage architectural scénographique sublimant les textures et les feuillages',
        ],
        technologies: ['Arrosage goutte-à-goutte basse pression', 'Éclairage LED architectural', 'Mobilier d’extérieur'],
        applications: ['Hôtels & resorts 5 étoiles', 'Résidences diplomatiques', 'Parcs publics urbains'],
      },
      {
        id: 'espaces-naturels-hydraulique',
        title: 'Espaces naturels & Travaux hydrauliques',
        tagline: 'Gestion durable de la ressource en eau et aménagement de zones humides',
        description:
          'Maîtrise des eaux pluviales et restauration de plans d’eau naturels. AGS conçoit des bassins de rétention paysagers, des réseaux de fossés enherbés et des systèmes de dépollution végétale (phytoépuration).',
        features: [
          'Création de bassins d’infiltration et de lagunage paysager',
          'Aménagement et reprofilage de cours d’eau temporaires et marigots',
          'Systèmes de drainage agricole et urbain pour éviter la stagnation des eaux',
          'Lutte contre la salinisation des terres et préservation de la ressource aquatique',
        ],
        technologies: ['Bassins filtrants végétalisés', 'Gabions et enrochements drainants', 'Écluses régulatrices'],
        applications: ['Aménagements fluviaux', 'Gestion des eaux d’orage en ville', 'Périmètres agricoles'],
      },
    ],
  },
  {
    // Pôle ajouté lors de la fusion. Les textes et le visuel proviennent
    // exclusivement du projet principal (data/content.json, entrée
    // « materiels-equipements », et public/images/expertise-materiel.jpg).
    id: 'materiels-equipements',
    eyebrow: 'Pôle 03',
    title: 'Matériels & équipements',
    headline: 'Fourniture et conseil en matériels pour l’entretien et la mise en œuvre des sols.',
    description:
      'Nous conseillons et mettons à disposition des équipements adaptés aux chantiers d’aménagement, d’entretien sportif et d’espaces verts.',
    image: '/images/expertise-materiel.jpg',
    // TODO(AGS) : sous-expertises à définir par AGS (titre, accroche,
    // description, caractéristiques, technologies, applications).
    // Tant que cette liste est vide, la page affiche « Contenu en préparation ».
    subExpertises: [],
  },
];
