export interface JobOffer {
  id: string;
  title: string;
  department: string;
  location: string;
  contractType: string;
  experienceLevel: string;
  description: string;
  missions: string[];
  profile: string[];
}

export const jobOffersData: JobOffer[] = [
  {
    id: 'conducteur-travaux-sport',
    title: 'Conducteur de Travaux — Infrastructures Sportives',
    department: 'Pôle Sport',
    location: 'Grand-Bassam (avec déplacements sur les chantiers)',
    contractType: 'CDI',
    experienceLevel: '3 à 5 ans d’expérience',
    description:
      'Rattaché à la Direction Technique, vous pilotez la réalisation de chantiers de terrains de football (hybride, synthétique, naturel) et pistes d’athlétisme depuis l’installation jusqu’à la livraison.',
    missions: [
      'Superviser les équipes de terrassement, de pose de drainage et d’engazonnement',
      'Assurer le respect scrupuleux des plannings, des budgets et des normes de sécurité',
      'Coordonner les sous-traitants locaux et les fournisseurs de matériaux',
      'Être l’interlocuteur direct du maître d’œuvre lors des réunions de chantier',
    ],
    profile: [
      'Ingénieur ou technicien supérieur en Travaux Publics / Génie Civil',
      'Expérience confirmée sur des chantiers d’infrastructures sportives ou de terrassement',
      'Sens aigu de l’organisation, du leadership terrain et de la sécurité des compagnons',
    ],
  },
  {
    id: 'ingenieur-agronome-paysagiste',
    title: 'Ingénieur Agronome & Paysagiste — Espaces Vivants',
    department: 'Pôle Paysage & Environnement',
    location: 'Grand-Bassam (avec déplacements sur les chantiers)',
    contractType: 'CDI',
    experienceLevel: '3+ ans d’expérience',
    description:
      'Vous concevez et supervisez les projets d’aménagement paysager d’exception, de revégétalisation de talus et de restauration écologique des sols en milieu tropical.',
    missions: [
      'Réaliser les diagnostics pédo-climatiques et choisir les palettes végétales adaptées',
      'Dimensionner les réseaux d’arrosage automatique éco-responsables et de drainage',
      'Piloter la production en pépinière et la qualité des transplants sur les chantiers',
      'Établir les plans de gestion et d’entretien à long terme des végétaux',
    ],
    profile: [
      'Diplôme d’ingénieur agronome, paysagiste concepteur ou équivalent',
      'Excellente connaissance de la flore ouest-africaine et des techniques de génie végétal',
      'Maîtrise des logiciels de CAO paysagère et de dimensionnement hydraulique',
    ],
  },
  {
    id: 'chef-equipe-hydraulique-arrosage',
    title: 'Chef d’Équipe — Réseaux Hydrauliques & Arrosage Automatisé',
    department: 'Pôle Technique',
    location: 'Grand-Bassam',
    contractType: 'CDI',
    experienceLevel: '2 à 4 ans d’expérience',
    description:
      'Responsable de l’installation et de la maintenance des réseaux de pompage, d’irrigation centralisée de golfs/stades et de drainage profond.',
    missions: [
      'Pose de canalisations PEHD/PVC, électrovannes et programmateurs satellites',
      'Raccordement des stations de pompage et systèmes de filtration',
      'Réalisation des essais de pression et des audits de pluviométrie sur terrains',
      'Formation des agents d’entretien locaux des clients',
    ],
    profile: [
      'Formation en plomberie industrielle, électromécanique ou hydraulique agricole',
      'Expérience des réseaux sous pression et de l’arrosage d’espaces verts / sportifs',
      'Rigueur, autonomie et goût pour le travail de précision en extérieur',
    ],
  },
  {
    id: 'geometre-topographe-3d',
    title: 'Géomètre Topographe — Nivellement Laser & 3D',
    department: 'Pôle Technique',
    location: 'Grand-Bassam (avec déplacements sur les chantiers)',
    contractType: 'CDI',
    experienceLevel: '2 à 5 ans d’expérience',
    description:
      'Vous assurez les relevés topographiques, les implantations de haute précision et le guidage 3D/laser des chantiers de stades, pistes d’athlétisme et parcours de golf.',
    missions: [
      'Réaliser les levés topographiques initiaux et les plans de récolement en fin de chantier',
      'Paramétrer et calibrer les stations totales, GPS RTK et systèmes de guidage laser d’engins',
      'Contrôler la planéité et les pentes de drainage selon les tolérances FIFA et World Athletics',
      'Produire les cubatures et modèles numériques de terrain (MNT) pour le bureau d’études',
    ],
    profile: [
      'Diplôme de technicien supérieur ou ingénieur en topographie / géomatique',
      'Maîtrise d’AutoCAD, Covadis et des instruments Leica / Trimble en guidage chantier',
      'Exigence de précision millimétrique et aptitude au travail en équipe sur le terrain',
    ],
  },
  {
    id: 'responsable-pepiniere-vegetale',
    title: 'Responsable Pépinière & Production Végétale',
    department: 'Pôle Paysage & Environnement',
    location: 'Grand-Bassam',
    contractType: 'CDI',
    experienceLevel: '3+ ans d’expérience',
    description:
      'À la tête de nos sites de production horticole, vous orchestrez la multiplication d’espèces locales adaptées au climat sahélien et tropical ainsi que la préparation des végétaux pour nos grands chantiers.',
    missions: [
      'Planifier les cultures, bouturages et mises en conteneurs selon le calendrier des projets',
      'Superviser la fertilisation raisonnée, la protection phytosanitaire biologique et l’irrigation',
      'Garantir la traçabilité, la vigueur racinaire et la conformité des lots livrés sur site',
      'Encadrer et former les équipes d’horticulteurs et d’agents de pépinière au quotidien',
    ],
    profile: [
      'Formation supérieure en horticulture, agronomie tropicale ou gestion de pépinière',
      'Expérience confirmée dans la culture d’arbres, arbustes et graminées d’Afrique de l’Ouest',
      'Sens de la planification, rigueur agronomique et aptitudes managériales avérées',
    ],
  },
  {
    id: 'operateur-engins-terrassement-precision',
    title: 'Opérateur d’Engins de Terrassement de Précision',
    department: 'Pôle Sport',
    location: 'Grand-Bassam',
    contractType: 'CDI',
    experienceLevel: '3 à 5 ans d’expérience',
    description:
      'Spécialisé dans la préparation des fonds de forme sportifs, vous conduisez des niveleuses, chargeuses compactes et engins guidés par laser pour obtenir des plateformes irréprochables.',
    missions: [
      'Exécuter le réglage fin des plateformes de jeux, sous-couches drainantes et pistes',
      'Travailler en synergie avec le topographe sous guidage laser 2D/3D',
      'Assurer l’entretien de premier niveau, le nettoyage et la vérification quotidienne du matériel',
      'Appliquer strictement les consignes de sécurité et de coactivité sur les zones de travaux',
    ],
    profile: [
      'CACES ou certification équivalente de conduite d’engins de chantier de précision',
      'Expérience significative en nivellement fin sur plateformes sportives ou voirie exigeante',
      'Calme, dextérité et respect rigoureux des règles de sécurité mécanique',
    ],
  },
  {
    id: 'charge-etudes-techniques-chiffrage',
    title: 'Chargé d’Études Techniques & Chiffrage',
    department: 'Bureau d’Études',
    location: 'Grand-Bassam',
    contractType: 'CDI',
    experienceLevel: '3 à 5 ans d’expérience',
    description:
      'En appui à la Direction Technique et Commerciale, vous analysez les dossiers d’appels d’offres, concevez les solutions constructives (FiberSoil, hybrides, aménagements) et établissez les chiffrages détaillés.',
    missions: [
      'Étudier les cahiers des charges techniques, quantitatifs et contraintes géotechniques',
      'Consulter les fournisseurs spécialisés et bâtir les déboursés secs des opérations',
      'Rédiger les mémoires techniques, plannings prévisionnels et variantes d’optimisation',
      'Assurer la passation complète des dossiers techniques aux conducteurs de travaux',
    ],
    profile: [
      'Ingénieur Génie Civil, Travaux Publics ou Économiste de la construction',
      'Expérience en bureau d’études d’exécution ou chiffrage d’infrastructures extérieures',
      'Capacité d’analyse chiffrée, maîtrise d’Excel avancé, MS Project et logiciels CAO',
    ],
  },
  {
    id: 'responsable-qse-chantiers',
    title: 'Responsable Qualité, Sécurité & Environnement (QSE)',
    department: 'Direction Opérations & QSE',
    location: 'Grand-Bassam',
    contractType: 'CDI',
    experienceLevel: '4+ ans d’expérience',
    description:
      'Garant de nos standards humains et environnementaux, vous déployez la politique QSE sur l’ensemble des chantiers sportifs et paysagers ainsi que sur nos bases logistiques.',
    missions: [
      'Réaliser les visites de prévention, audits de sécurité et causeries chantiers auprès des équipes',
      'Piloter les Plans Particuliers de Sécurité et de Protection de la Santé (PPSPS)',
      'Suivre la gestion des déchets de chantier, la préservation des sols et la conformité réglementaire',
      'Animer la montée en compétence sécurité des chefs d’équipe et sous-traitants',
    ],
    profile: [
      'Formation supérieure en Qualité, Hygiène, Sécurité et Environnement (QHSE)',
      'Expérience terrain indispensable dans le secteur du BTP, VRD ou des infrastructures',
      'Autorité bienveillante, pédagogie et capacité à fédérer les équipes autour du zéro accident',
    ],
  },
  {
    id: 'technicien-maintenance-terrains-golfs',
    title: 'Technicien Maintenance — Terrains Sportifs & Golfs',
    department: 'Pôle Sport',
    location: 'Grand-Bassam',
    contractType: 'CDI',
    experienceLevel: '2 à 4 ans d’expérience',
    description:
      'Vous intervenez en phase d’exploitation et de pérennisation sur nos stades et complexes golfiques pour maintenir la qualité agronomique et mécanique des surfaces de jeu.',
    missions: [
      'Réaliser les opérations culturales spécialisées : tonte hélicoïdale, carottage, sablage et regarnissage',
      'Effectuer l’entretien préventif des surfaces synthétiques et hybrides (brossage, décompactage)',
      'Diagnostiquer les maladies du gazon, ajuster la nutrition minérale et suivre l’humidité des sols',
      'Tenir le registre technique d’entretien et conseiller les gestionnaires d’équipements',
    ],
    profile: [
      'Formation en intendance de terrains sportifs, agronomie ou espaces verts',
      'Expérience pratique sur pelouses naturelles sportives, greens de golf ou gazons hybrides',
      'Sens du détail, réactivité et passion pour la qualité des surfaces sportives',
    ],
  },
];

export const tradeCategories = [
  'Conducteur de travaux / Chef de chantier',
  'Ingénieur agronome / Paysagiste',
  'Technicien hydraulique & arrosage',
  'Topographe / Géomètre',
  'Opérateur d’engins de terrassement de précision',
  'Horticulteur / Responsable pépinière',
  'Gestion de projet / Bureau d’études',
  'Fonctions supports (Achats, Logistique, QSE)',
];
