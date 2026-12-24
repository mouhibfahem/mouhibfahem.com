export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Web' | 'Mobile' | 'Cybersécurité' | 'Java/Systèmes' | 'Architecture/UML' | 'Algorithmique' | 'IA';
  badgeType: 'Featured' | 'Académique' | 'Production';
  year: string;
  description: string;
  detailedPoints: string[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  founder?: boolean;
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  degree: string;
  description?: string;
  current?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: 'Associatif' | 'Stage';
  bullets: string[];
  current?: boolean;
  score?: string;
  docUrl?: string;
  docLabel?: string;
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: { name: string; level?: string; icon?: string }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badgeText: string;
  description: string;
  image?: string;
  verifyUrl?: string;
  featured?: boolean;
}

export interface Language {
  name: string;
  level: string;
  percentage: number;
}

export interface TechLogo {
  name: string;
  category: string;
}

export const personalData = {
  name: "Mouhib Fahem",
  title: "Élève Ingénieur en Génie Informatique",
  grade: "Dernière année (Cycle d'Ingénieur)",
  subtitle: "Dernière année du Cycle d'Ingénieur • Promo 2027",
  institution: "ENICarthage (École Nationale d'Ingénieurs de Carthage)",
  domain: "mouhibfahem.cv",
  email: "mouhib.fahem@enicar.ucar.tn",
  phone: "+216 24 640 474",
  location: "Tunis, Tunisie",
  linkedin: "https://www.linkedin.com/in/mouhib-fahem/",
  linkedinDisplay: "linkedin.com/in/mouhib-fahem",
  github: "https://github.com/mouhibfahem",
  credly: "https://www.credly.com/users/mouhib-fahem",
  cvPath: "/CV_Mouhib_Fahem.pdf",
  status: "Option Génie Informatique — ENICarthage",
  currentFocus: "Développement Full-Stack (Next.js · React · Node.js · Spring Boot) · Cybersécurité & SOC (Suricata · Wazuh · Splunk · MITRE) · Cloud AWS · Réseaux CCNA · IA générative (NVIDIA)",
  specializationPills: [
    "Délégué Général ENICarthage",
    "Fondateur de Scoutini",
    "Full-Stack Next.js & Node.js",
    "Spring Boot 3 & Java",
    "Cybersécurité & SOC (SIEM)",
    "Réseaux CCNA Cisco",
    "Cloud AWS Foundations",
    "IA Générative NVIDIA",
    "Docker & CI/CD"
  ],
  bio: "Élève ingénieur en dernière année de Génie Informatique à l'ENICarthage et Délégué Général des Étudiants, orienté développement full-stack (Next.js, React, Node.js, Spring Boot) avec des compétences complémentaires en cybersécurité & SOC, cloud et IA générative. Stage noté 19/20 chez Clickovate (migration de Sage 100 Comptabilité vers une plateforme SaaS) et porteur d'EniGov, déployée en production sur enigov.tn et utilisée par plus de 800 étudiants.",
  highlights: [
    { label: "Formation Ingénieur", value: "Dernière année", description: "ENICarthage (Promo 2027)" },
    { label: "Dernier Stage", value: "Note 19/20", description: "Clickovate — SaaS Sage 100" },
    { label: "Certifications", value: "11 certifs", description: "NVIDIA, CCNA, AWS, Python, GitHub" },
    { label: "En production", value: "enigov.tn", description: "Plateforme EniGov déployée" },
  ]
};

export const techLogosData: TechLogo[] = [
  { name: "Next.js", category: "Full-Stack" },
  { name: "Node.js & Express", category: "Backend" },
  { name: "Prisma ORM", category: "ORM" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Spring Boot 3", category: "Framework" },
  { name: "Java (POO / Spring)", category: "Backend" },
  { name: "IA Générative (Diffusion)", category: "IA / NVIDIA" },
  { name: "TypeScript", category: "Language" },
  { name: "React", category: "Frontend" },
  { name: "Oracle Database", category: "Database" },
  { name: "AWS Cloud", category: "Cloud" },
  { name: "CCNA Cisco", category: "Networking" },
  { name: "Docker", category: "DevOps" },
  { name: "Android (Java/Retrofit)", category: "Mobile" },
  { name: "Git & GitHub", category: "DevOps" },
  { name: "Python", category: "AI / Data" },
  { name: "C / C++", category: "Systems" },
];

export const educationData: EducationItem[] = [
  {
    id: "enicarthage",
    period: "2024 – Présent",
    institution: "École Nationale d'Ingénieurs de Carthage (ENICarthage)",
    degree: "Élève Ingénieur en Génie Informatique – Dernière année",
    description: "Cursus d'excellence en ingénierie informatique : Architectures logicielles distribuées, Microservices, Cloud & DevOps, Réseaux d'entreprise (CCNA), Sécurité des SI, Bases de données avancées, Big Data, Intelligence Artificielle et Génie Logiciel.",
    current: true,
  },
  {
    id: "fsmonastir",
    period: "2022 – 2024",
    institution: "Faculté des Sciences de Monastir",
    degree: "Cycle Préparatoire aux Études d'Ingénieurs",
    description: "Formation intensive en mathématiques avancées, physique fondamentale, informatique théorique, algorithmique et sciences de l'ingénieur.",
  },
  {
    id: "bac",
    period: "Juin 2022",
    institution: "Lycée Ben Guerdane",
    degree: "Baccalauréat Mathématiques",
    description: "Obtenu avec mention. Solide socle en raisonnement logique, analyse mathématique et modélisation scientifique.",
  }
];

export const projectsData: Project[] = [
  {
    id: "var",
    title: "VAR explicable",
    subtitle: "Reconnaissance de Fautes de Football par Vidéo Multi-vues",
    category: "IA",
    badgeType: "Académique",
    year: "2026",
    description: "Système de vision par ordinateur qui regarde une action de football sous plusieurs angles, propose le type de faute et la sanction, puis montre ce qui a motivé sa décision. Projet académique en cours, réalisé en équipe de 4.",
    detailedPoints: [
      "9 modèles comparés sur SoccerNet-MVFoul : CNN, ResNet-18 et 50, ViT, Swin, MViT, CLIP, DINOv2 et Qwen2-VL.",
      "Meilleur modèle : MViT-v2-S, score 0,372 sur 251 actions de test (hasard 0,19 ; référence publiée VARS 0,39).",
      "Explication des décisions par Grad-CAM, contrôlée par un test de fidélité.",
      "Application Streamlit testée sur 15 actions réelles de la saison 2025/26."
    ],
    tags: ["Python", "PyTorch", "Vision par ordinateur", "Deep Learning", "Hugging Face", "Grad-CAM", "Streamlit"],
  },
  {
    id: "sage100-web",
    title: "Plateforme SaaS Sage 100 Web",
    subtitle: "Migration & Digitalisation de Logiciel Comptable",
    category: "Web",
    badgeType: "Featured",
    year: "2026",
    description: "Conception et développement full-stack d'une plateforme web SaaS remplaçant le logiciel desktop Sage 100 Comptabilité pour les cabinets et entreprises. Réalisé lors du stage chez Clickovate et évalué 19/20 avec félicitations.",
    detailedPoints: [
      "Développement de bout en bout des modules comptables cœur de la plateforme (plan comptable, journaux, écritures, Grand-Livre, balances).",
      "Backend API REST sous Node.js & Express avec Prisma ORM sur base de données PostgreSQL.",
      "Frontend réactif sous Next.js, React et Tailwind CSS avec prototype Figma et design multi-rôles.",
      "Mise en place de la gestion des accès multi-rôles et de la sécurité renforcée (JWT, BCrypt, Helmet, rate-limiting).",
      "Évalué 19/20 par l'entreprise avec félicitations pour la rigueur d'implémentation et la fiabilité."
    ],
    tags: ["Next.js", "React", "Node.js", "Express", "Prisma ORM", "PostgreSQL", "Tailwind CSS", "Sage 100"],
  },

  {
    id: "enigov",
    title: "EniGov",
    subtitle: "Plateforme Web de Gouvernance Étudiante Déployée en Production",
    category: "Web",
    badgeType: "Featured",
    year: "2026",
    description: "Conception, développement et déploiement en production d'une plateforme web dédiée à la gouvernance étudiante à l'ENICarthage. Accessible sur enigov.tn, elle centralise les réclamations étudiantes, la communication et le suivi des requêtes avec l'administration.",
    detailedPoints: [
      "Conception et développement full-stack réactif et ergonomique pour plus de 800 étudiants.",
      "Back-end API REST sécurisé en Java Spring Boot 3 (Spring Security / JWT, Spring Data JPA) sur PostgreSQL ; front React (Vite) + Tailwind CSS.",
      "Gestion centralisée des réclamations étudiantes, communication directe et suivi transparent des demandes.",
      "Déploiement en production avec nom de domaine dédié (enigov.tn) et utilisation active par la communauté étudiante."
    ],
    tags: ["React", "Vite", "Spring Boot 3", "Java", "Spring Security (JWT)", "JPA", "PostgreSQL", "Production"],
    liveUrl: "https://enigov.tn",
  },
  {
    id: "scoutini",
    title: "Scoutini Platform",
    subtitle: "Plateforme de Détection & Recrutement de Talents Footballistiques",
    category: "Web",
    badgeType: "Featured",
    year: "2026",
    description: "Plateforme SaaS full-stack pour jeunes joueurs, scouts, clubs et académies. Gestion complète des profils, évaluation des compétences techniques via radars FIFA-like et hébergement de vidéos d'essais.",
    detailedPoints: [
      "Architecture Full-Stack moderne : Frontend réactif sous React / Vite et Backend API REST sous Node.js / Express.",
      "Modélisation relationnelle avec Prisma ORM & PostgreSQL pour la gestion multi-rôles (Joueurs, Scouts, Clubs, Académies).",
      "Profils joueurs numériques enrichis : métriques de performance radar (vitesse, technique, physique, passes, tirs).",
      "Intégration de séquences vidéo d'essais (Highlights) et filtres de recherche multicritères par région, âge et poste."
    ],
    tags: ["React", "Node.js", "Express", "Prisma ORM", "PostgreSQL", "Tailwind CSS", "Vite", "JWT"],
    liveUrl: "https://scoutini.com",
    founder: true,
  },
  {
    id: "soc-lab",
    title: "SOC de Laboratoire",
    subtitle: "Détection & Réponse aux Intrusions (Blue Team)",
    category: "Cybersécurité",
    badgeType: "Featured",
    year: "2026",
    description: "Chaîne SOC complète de détection d'intrusions déployée sur 6 machines virtuelles réparties en 2 réseaux isolés. Projet de cybersécurité réalisé en équipe de 4.",
    detailedPoints: [
      "Déploiement d'une chaîne SOC complète : NIDS (Suricata, Zeek), HIDS (Wazuh), SIEM (Splunk) et tableaux de bord Grafana.",
      "Règles de détection personnalisées (Wazuh) et corrélation réseau + hôte dans Splunk : 5 alertes, 3 tableaux de bord (20 panneaux).",
      "Scénarios d'attaque simulés (Kali) mappés sur MITRE ATT&CK, registre de tests et configurations versionnées (Git)."
    ],
    tags: ["Suricata", "Zeek", "Wazuh", "Splunk", "Grafana", "MITRE ATT&CK", "Linux", "Git"],
  },
  {
    id: "smart-healthcare",
    title: "Smart Healthcare",
    subtitle: "Architecture Orientée Services (SOAP · REST · GraphQL · gRPC)",
    category: "Web",
    badgeType: "Featured",
    year: "2026",
    description: "Plateforme e-santé intégrant quatre styles de services web dans une architecture orientée services, conteneurisée et déployée en production.",
    detailedPoints: [
      "Intégration de 4 styles de services dans une même architecture : SOAP, REST, GraphQL et gRPC.",
      "25 tests d'intégration automatisés et conteneurisation Docker.",
      "Déployée en production sur Render."
    ],
    tags: ["SOAP", "REST", "GraphQL", "gRPC", "Node.js", "Docker", "Render"],
    liveUrl: "https://matri-sante.onrender.com",
  },
  {
    id: "bengodelivery",
    title: "BengoDelivery",
    subtitle: "Application Mobile de Supervision de Livraisons & API Backend",
    category: "Mobile",
    badgeType: "Featured",
    year: "2026",
    description: "Solution d'ingénierie logicielle basée sur une architecture 3 couches : application Android native (Retrofit), API REST Spring Boot 3 sécurisée par JWT et BCrypt, base Oracle et notifications push Firebase Cloud Messaging.",
    detailedPoints: [
      "Architecture 3 couches : Client mobile Android (Java/XML, Retrofit) + API REST Spring Boot 3 + Base de données Oracle.",
      "Sécurité industrielle : Authentification stateless JWT, hachage BCrypt et gestion des autorisations.",
      "Deux parcours dédiés selon le rôle utilisateur (contrôleur et livreur).",
      "Système de notifications push en temps réel via Firebase Cloud Messaging (FCM)."
    ],
    tags: ["Android (Java)", "Retrofit", "Spring Boot 3", "Oracle DB", "JWT", "BCrypt", "Firebase FCM"],
  },
  {
    id: "minierp",
    title: "Mini ERP en Java",
    subtitle: "Système de Gestion d'Entreprise Modularisé",
    category: "Java/Systèmes",
    badgeType: "Académique",
    year: "2025",
    description: "Application d'entreprise complète pour la gestion des clients, commandes et articles. Conception Orientée Objet (POO) avancée garantissant modularité et réutilisabilité.",
    detailedPoints: [
      "Application stricte des principes POO, encapsulation et Design Patterns d'architecture.",
      "Gestion des clients, commandes, catalogue d'articles et calcul des factures.",
      "Persistance des transactions et modélisation modulaire du domaine métier."
    ],
    tags: ["Java", "POO", "Design Patterns", "Data Structures", "Architecture Modulaire"],
  },
  {
    id: "gl-uml",
    title: "Modélisation Système & Spécifications (GL / UML)",
    subtitle: "Ingénierie des Besoins & Conception Formelle UML",
    category: "Architecture/UML",
    badgeType: "Académique",
    year: "2025",
    description: "Analyse des besoins complexes d'un système d'information, rédaction du cahier des charges et modélisation complète sous norme UML (cas d'utilisation, classes, séquences).",
    detailedPoints: [
      "Diagrammes de cas d'utilisation, diagrammes de classes et diagrammes de séquences détaillés.",
      "Spécifications fonctionnelles et non-fonctionnelles selon les standards du Génie Logiciel.",
      "Modélisation des architectures logicielles et définition des scénarios nominaux et d'exception."
    ],
    tags: ["UML", "Génie Logiciel", "Diagrammes de Séquence", "Diagrammes de Classes", "Spécifications"],
  },
  {
    id: "cpp-algos",
    title: "Algorithmes & Structures de Données (C / C++)",
    subtitle: "Programmation Bas Niveau & Optimisation Algorithmique",
    category: "Algorithmique",
    badgeType: "Académique",
    year: "2024 - 2025",
    description: "Implémentation d'algorithmes avancés et de structures de données optimisées en C et C++ avec gestion manuelle de la mémoire et analyse de complexité.",
    detailedPoints: [
      "Gestion manuelle rigoureuse de la mémoire (pointeurs, allocations dynamiques, gestion des fuites mémoire).",
      "Implémentation d'arbres binaires, graphes, tables de hachage, piles, files et algorithmes de tri/recherche.",
      "Analyse asymptotique de complexité temporelle et spatiale (notation Grand O)."
    ],
    tags: ["C", "C++", "Pointeurs & Mémoire", "Graphes & Arbres", "Algorithmique Avancée"],
  }
];

// VAR explicable : tous les chiffres affichés. Un nouveau résultat = une ligne à changer ici.
export const varResults = {
  chance: 0.19,
  reference: 0.385,
  models: [
    { name: "MViT-v2-S", kind: "vidéo", score: 0.372 },
    { name: "ResNet-50", kind: "image", score: 0.323 },
    { name: "DINOv2", kind: "gelé", score: 0.299 },
    { name: "Swin-T", kind: "image", score: 0.271 },
    { name: "ResNet-18", kind: "image", score: 0.267 },
    { name: "ViT-B/16", kind: "image", score: 0.262 },
    { name: "CLIP", kind: "gelé", score: 0.259 },
    { name: "Qwen2-VL", kind: "QLoRA", score: 0.253 },
    { name: "CNN maison", kind: "de zéro", score: 0.199 },
  ],
};

export const experienceData: ExperienceItem[] = [
  {
    id: "clickovate",
    period: "Juin 2026 – Août 2026",
    role: "Stagiaire Développeur Full-Stack",
    organization: "Clickovate",
    type: "Stage",
    current: false,
    score: "19 / 20",
    bullets: [
      "Conception et développement d'une plateforme SaaS de comptabilité destinée à remplacer le logiciel Sage 100 Comptabilité.",
      "Développement des modules comptables cœur de la plateforme (plan comptable, journaux, écritures, Grand-Livre, balances).",
      "Développement front-end (Next.js, React) et back-end (Node.js, Express, Prisma, PostgreSQL) de bout en bout.",
      "Mise en place de la gestion des accès multi-rôles et de la sécurité renforcée de la plateforme.",
      "Stage évalué 19/20 par l'entreprise avec félicitations pour la rigueur technique et la complétude des livrables."
    ]
  },
  {
    id: "delegue-general",
    period: "2024 – Présent",
    role: "Délégué Général des Étudiants",
    organization: "ENICarthage (École Nationale d'Ingénieurs de Carthage)",
    type: "Associatif",
    current: true,
    docUrl: "https://drive.google.com/file/d/1dnqszncYW9vSiAsofi-zd8RPCSqCVxdP/view",
    docLabel: "Attestation de remerciements",
    bullets: [
      "Représentation officielle de 800 étudiants auprès de l'administration et de la direction de l'ENICarthage.",
      "Membre du Conseil Scientifique de l'école (récompensé par une attestation officielle de remerciements).",
      "Initiative et réalisation d'EniGov (enigov.tn), utilisée par les étudiants pour la résolution de problématiques académiques.",
      "Pilotage et coordination des délégués de classe de l'ensemble des filières, en binôme avec la déléguée générale adjointe."
    ]
  },
  {
    id: "microsoft-tech-club",
    period: "2024 – 2026",
    role: "Secrétaire Général",
    organization: "Microsoft Tech Club ENICarthage",
    type: "Associatif",
    current: false,
    bullets: [
      "Organisation d'événements technologiques, hackathons et formations techniques pour les élèves ingénieurs.",
      "Coordination d'équipe, planification des plannings de formation et gestion logistique."
    ]
  },
  {
    id: "tunisie-telecom",
    period: "Juillet 2025",
    role: "Stagiaire Réseau & Télécom",
    organization: "Tunisie Telecom",
    type: "Stage",
    bullets: [
      "Traitement des dérangements réseau et suivi des réclamations clients avec les équipes techniques.",
      "Découverte des infrastructures télécom (RG, SR, PC, fibre optique)."
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Backend & Frameworks",
    iconName: "Layers",
    skills: [
      { name: "Node.js", level: "Avancé" },
      { name: "Express.js", level: "Avancé" },
      { name: "Spring Boot 3", level: "Avancé" },
      { name: "JPA / JDBC", level: "Maîtrisé" },
      { name: "Prisma ORM", level: "Avancé" },
      { name: "API REST", level: "Avancé" },
      { name: "JWT / BCrypt", level: "Avancé" }
    ]
  },
  {
    category: "Frontend & Mobile",
    iconName: "Code2",
    skills: [
      { name: "React", level: "Avancé" },
      { name: "Next.js", level: "Avancé" },
      { name: "TypeScript / JS", level: "Avancé" },
      { name: "HTML5 / CSS3", level: "Avancé" },
      { name: "Angular", level: "Intermédiaire" },
      { name: "Android (Java/XML)", level: "Maîtrisé" },
      { name: "Retrofit & FCM", level: "Maîtrisé" }
    ]
  },
  {
    category: "IA & Deep Learning",
    iconName: "Sparkles",
    skills: [
      { name: "Modèles de diffusion", level: "Certifié NVIDIA" },
      { name: "IA Générative", level: "Certifié NVIDIA" },
      { name: "Deep Learning", level: "Pratique" },
      { name: "PyTorch", level: "Pratique" },
      { name: "Vision par ordinateur", level: "Pratique" },
      { name: "Python", level: "Certifié PE1 & PE2" },
      { name: "Data Science", level: "Certifié Cisco" }
    ]
  },
  {
    category: "Langages de Programmation",
    iconName: "Code2",
    skills: [
      { name: "Java (POO, Spring)", level: "Avancé" },
      { name: "Python", level: "Certifié" },
      { name: "TypeScript / JS", level: "Avancé" },
      { name: "SQL", level: "Avancé" },
      { name: "C / C++", level: "Maîtrisé" }
    ]
  },
  {
    category: "Bases de Données",
    iconName: "Database",
    skills: [
      { name: "PostgreSQL", level: "Avancé" },
      { name: "Oracle Database", level: "Avancé" },
      { name: "MySQL", level: "Avancé" },
      { name: "MongoDB", level: "Intermédiaire" },
      { name: "SQLite", level: "Maîtrisé" }
    ]
  },
  {
    category: "Cybersécurité & SOC",
    iconName: "Shield",
    skills: [
      { name: "SOC / Blue Team" },
      { name: "SIEM — Splunk" },
      { name: "NIDS — Suricata & Zeek" },
      { name: "HIDS — Wazuh" },
      { name: "MITRE ATT&CK" },
      { name: "Détection d'intrusions" },
      { name: "Introduction Cybersécurité", level: "Certifié Cisco" }
    ]
  },
  {
    category: "Réseaux d'entreprise (CCNA)",
    iconName: "Network",
    skills: [
      { name: "TCP/IP, IPv4 & IPv6", level: "CCNA SRWE" },
      { name: "VLAN & Inter-VLAN", level: "CCNA SRWE" },
      { name: "STP & OSPF Routing", level: "CCNA SRWE" },
      { name: "DHCP, NAT & ACLs", level: "CCNA SRWE" },
      { name: "Wireless Networks", level: "CCNA SRWE" }
    ]
  },
  {
    category: "Outils & DevOps",
    iconName: "Cpu",
    skills: [
      { name: "Git & GitHub", level: "Avancé" },
      { name: "Docker", level: "Intermédiaire" },
      { name: "AWS Cloud", level: "Certifié" },
      { name: "Maven", level: "Maîtrisé" },
      { name: "Figma", level: "Maîtrisé" },
      { name: "VS Code", level: "Avancé" }
    ]
  },
  {
    category: "Concepts & Génie Logiciel",
    iconName: "Cpu",
    skills: [
      { name: "POO Avancée", level: "Expert" },
      { name: "Architecture Client-Serveur / SaaS", level: "Expert" },
      { name: "Modélisation UML", level: "Avancé" },
      { name: "Génie Logiciel", level: "Avancé" },
      { name: "Leadership & Gestion d'Équipe", level: "Délégué Général" }
    ]
  }
];

const credlyBadge = (id: string) => `https://www.credly.com/badges/${id}/public_url`;

export const certificationsData: Certification[] = [
  {
    id: "nvidia-agentic-ai",
    title: "Building Agentic AI Applications with Large Language Models",
    issuer: "NVIDIA Deep Learning Institute",
    date: "Novembre 2026",
    badgeText: "IA agentique",
    description: "Conception d'applications d'IA agentique avec des grands modèles de langage : agents, outils, orchestration et raisonnement en plusieurs étapes.",
    image: "/badges/nvidia-agentic-ai.svg",
    verifyUrl: "https://learn.nvidia.com/certificates?id=1L3uDwKhT7Om1mzfmvUCBQ",
    featured: true,
  },
  {
    id: "nvidia-diffusion-models",
    title: "Generative AI with Diffusion Models",
    issuer: "NVIDIA Deep Learning Institute",
    date: "Novembre 2026",
    badgeText: "IA Générative",
    description: "Fondements et architecture des modèles de diffusion : pipelines de génération d'images, conditionnement de texte, débruitage itératif, échantillonnage et applications d'IA générative.",
    image: "/badges/nvidia-diffusion-models.svg",
    verifyUrl: "https://learn.nvidia.com/certificates?id=mb9MgmUdSK-Dq4dH-lspJw",
    featured: true,
  },
  {
    id: "nvidia-deep-learning",
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA Deep Learning Institute",
    date: "Décembre 2026",
    badgeText: "Deep Learning",
    description: "Entraînement de réseaux de neurones profonds : réseaux convolutifs, augmentation de données, transfert d'apprentissage, modèles séquentiels et déploiement.",
    image: "/badges/nvidia-deep-learning.svg",
    verifyUrl: "https://learn.nvidia.com/certificates?id=r5ZCSonXRV6AjtqAWVGRow",
    featured: true,
  },
  {
    id: "ccna",
    title: "CCNA : Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy",
    date: "Juin 2026",
    badgeText: "Réseaux",
    description: "Architectures réseau d'entreprise : commutation, VLAN & Inter-VLAN, STP, routage OSPF, DHCP, NAT, ACL et réseaux sans fil.",
    image: "/badges/ccna-srwe.webp",
    verifyUrl: credlyBadge("d3c2c599-a13b-4135-9858-9597f3bcd8bc"),
    featured: true,
  },
  {
    id: "aws-cloud-foundations",
    title: "AWS Academy Graduate — Cloud Foundations",
    issuer: "Amazon Web Services (AWS Academy)",
    date: "Octobre 2026",
    badgeText: "Cloud",
    description: "Fondamentaux du cloud AWS : services cœur (EC2, S3, VPC, RDS), sécurité, architecture, tarification et support.",
    image: "/badges/aws-cloud-foundations.webp",
    verifyUrl: credlyBadge("0f3b35a5-7f1d-41c4-a795-bfcca85dbe39"),
    featured: true,
  },
  {
    id: "python-essentials-2",
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy × OpenEDG Python Institute",
    date: "Octobre 2026",
    badgeText: "Programmation",
    description: "Python intermédiaire : modules et packages, exceptions, chaînes, programmation orientée objet et gestion de fichiers.",
    image: "/badges/python-essentials-2.webp",
    verifyUrl: credlyBadge("5f92e95e-7c76-4b1d-89ad-d50f73e0b4a7"),
  },
  {
    id: "python-essentials-1",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy × OpenEDG Python Institute",
    date: "Octobre 2026",
    badgeText: "Programmation",
    description: "Bases de la programmation Python : types, opérateurs, contrôle de flux, fonctions, listes, tuples et dictionnaires.",
    image: "/badges/python-essentials-1.webp",
    verifyUrl: credlyBadge("24d3526c-105d-42b2-8c10-83ed6dab4816"),
  },
  {
    id: "intro-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "Octobre 2026",
    badgeText: "Cybersécurité",
    description: "Menaces, vulnérabilités et attaques courantes, protection des données et des systèmes, bonnes pratiques de sécurité.",
    image: "/badges/intro-cybersecurity.webp",
    verifyUrl: credlyBadge("dbec3510-adc7-4829-a308-94db07e99b3a"),
  },
  {
    id: "intro-data-science",
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    date: "Octobre 2026",
    badgeText: "Data",
    description: "Cycle de vie de la donnée, analyse et visualisation, et rôle de la data science dans la prise de décision.",
    image: "/badges/intro-data-science.webp",
    verifyUrl: credlyBadge("4624f1cb-aaf3-4c20-b5b1-2efd723d215f"),
  },
  {
    id: "intro-iot",
    title: "Introduction to IoT",
    issuer: "Cisco Networking Academy",
    date: "Octobre 2026",
    badgeText: "IoT",
    description: "Objets connectés, capteurs, transformation numérique et enjeux de sécurité de l'Internet des Objets.",
    image: "/badges/intro-iot.webp",
    verifyUrl: credlyBadge("fa35c7b4-7d86-4db5-92d9-3b058c6ce2b6"),
  },
  {
    id: "github",
    title: "GitHub Certification",
    issuer: "GitHub",
    date: "Octobre 2024",
    badgeText: "DevOps",
    description: "Gestion de version avec Git, workflows GitHub et pratiques de développement collaboratif.",
    verifyUrl: "https://www.credly.com/users/mouhib-fahem",
  }
];

export const languagesData: Language[] = [
  { name: "Arabe", level: "Langue maternelle", percentage: 100 },
  { name: "Français", level: "Niveau B2 (Courant / Académique)", percentage: 85 },
  { name: "Anglais", level: "Niveau B2 (Technique & Professionnel)", percentage: 85 }
];
