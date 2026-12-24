import type { Metadata, Viewport } from 'next';
import { Archivo, JetBrains_Mono } from 'next/font/google';
import './globals.css';

// Une seule famille, déclinée en largeur : normale pour le texte, élargie pour les titres.
const sans = Archivo({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['wdth'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-mono', display: 'swap' });

export const viewport: Viewport = {
  themeColor: '#0B1B33',
};

export const metadata: Metadata = {
  title: 'Mouhib Fahem (MouhibFahem) — Ingénieur Informatique | Portfolio',
  description: 'Mouhib Fahem, élève ingénieur en Génie Informatique à l\'ENICarthage, Délégué Général des Étudiants, porteur d\'EniGov et fondateur de Scoutini.',
  applicationName: 'Mouhib Fahem',
  appleWebApp: {
    title: 'Mouhib Fahem',
  },
  keywords: [
    'Mouhib Fahem',
    'MouhibFahem',
    'mouhibfahem.cv',
    'ENICarthage',
    'Ingénieur Informatique',
    'Génie Informatique Dernière Année',
    'Tunisie',
    'Java',
    'Spring Boot 3',
    'Next.js',
    'React',
    'Node.js',
    'Prisma ORM',
    'PostgreSQL',
    'IA Générative',
    'Modèles de diffusion',
    'Vision par ordinateur',
    'PyTorch',
    'SoccerNet',
    'NVIDIA Deep Learning Institute',
    'Sage 100 SaaS',
    'Clickovate',
    'EniGov',
    'Scoutini Platform',
    'BengoDelivery',
    'CCNA',
    'AWS Cloud Foundations',
    'Portfolio'
  ],
  authors: [{ name: 'Mouhib Fahem', url: 'https://mouhibfahem.cv' }],
  creator: 'Mouhib Fahem',
  metadataBase: new URL('https://mouhibfahem.cv'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: ['/favicon.png'],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '512x512' },
    ],
  },
  openGraph: {
    title: 'Mouhib Fahem — Élève Ingénieur en Génie Informatique (Dernière année)',
    description: 'Portfolio officiel de Mouhib Fahem — Élève ingénieur GI à l\'ENICarthage & Délégué Général des Étudiants. Découvrez mes projets, compétences et stages.',
    url: 'https://mouhibfahem.cv/',
    siteName: 'Mouhib Fahem',
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: '/mouhibfh.jpg', alt: 'Mouhib Fahem' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mouhib Fahem — Élève Ingénieur en Génie Informatique',
    description: 'Portfolio officiel de Mouhib Fahem - ENICarthage Dernière année GI',
    images: ['/mouhibfh.jpg'],
  },
  robots: { index: true, follow: true },
  verification: {
    google: 'gJY-TGj-kIJy4LV73IgKzwO1MEKwVa1OXerpP52piBY',
  },
};

// Schema.org Graph combining ProfilePage, Person, WebSite, and WebApplications
const structuredDataGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://mouhibfahem.cv/#website',
      'url': 'https://mouhibfahem.cv/',
      'name': 'Mouhib Fahem',
      'alternateName': ['MouhibFahem', 'mouhibfahem.cv', 'Mouhib Fahem Portfolio'],
      'inLanguage': 'fr-FR',
      'publisher': {
        '@id': 'https://mouhibfahem.cv/#person',
      },
    },
    {
      '@type': 'ProfilePage',
      '@id': 'https://mouhibfahem.cv/#webpage',
      'url': 'https://mouhibfahem.cv/',
      'name': 'Mouhib Fahem — Portfolio Officiel',
      'isPartOf': {
        '@id': 'https://mouhibfahem.cv/#website',
      },
      'mainEntity': {
        '@id': 'https://mouhibfahem.cv/#person',
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://mouhibfahem.cv/#person',
      'name': 'Mouhib Fahem',
      'alternateName': 'MouhibFahem',
      'url': 'https://mouhibfahem.cv/',
      'image': 'https://mouhibfahem.cv/mouhibfh.jpg',
      'sameAs': [
        'https://www.linkedin.com/in/mouhib-fahem/',
        'https://github.com/mouhibfahem',
        'https://www.credly.com/users/mouhib-fahem',
        'https://www.instagram.com/mouhib_fahem/',
        'https://www.facebook.com/mouhib.fahem.5',
      ],
      'jobTitle': 'Élève Ingénieur en Génie Informatique',
      'description': 'Élève ingénieur tunisien né en 2003, originaire de Ben Guerdane (Médenine), en dernière année de Génie Informatique à l\'ENICarthage (promo 2027) et Délégué Général des Étudiants. Porteur d\'EniGov (enigov.tn) et fondateur de Scoutini (scoutini.com). Développeur full-stack (Next.js, React, Node.js, Spring Boot) avec des compétences en cybersécurité & SOC, réseaux CCNA, cloud AWS et IA générative (NVIDIA).',
      'birthDate': '2003',
      'nationality': { '@type': 'Country', 'name': 'Tunisie' },
      'homeLocation': { '@type': 'Place', 'name': 'Tunis, Tunisie' },
      'knowsLanguage': ['ar', 'fr', 'en'],
      'affiliation': {
        '@type': 'EducationalOrganization',
        'name': 'ENICarthage (École Nationale d\'Ingénieurs de Carthage)',
      },
      'alumniOf': [
        {
          '@type': 'EducationalOrganization',
          'name': 'École Nationale d\'Ingénieurs de Carthage (ENICarthage)',
          'url': 'https://enicarthage.rnu.tn',
        },
        {
          '@type': 'EducationalOrganization',
          'name': 'Faculté des Sciences de Monastir (FSM)',
        },
      ],
      'memberOf': [
        {
          '@type': 'Organization',
          'name': 'Délégué Général des Étudiants de l\'ENICarthage',
        },
        {
          '@type': 'Organization',
          'name': 'Microsoft Tech Club ENICarthage',
        },
      ],
      'knowsAbout': [
        'Software Engineering',
        'Génie Informatique',
        'Full-Stack Web Development',
        'Next.js',
        'React',
        'Node.js',
        'Express.js',
        'Spring Boot 3',
        'Prisma ORM',
        'PostgreSQL',
        'IA Générative',
        'Modèles de Diffusion',
        'Deep Learning',
        'Computer Vision',
        'PyTorch',
        'Sage 100 SaaS Migration',
        'Cisco CCNA Networking',
        'AWS Cloud',
        'Python',
        'Cybersecurity',
        'Security Operations Center (SOC)',
        'Splunk',
        'Wazuh',
        'Suricata',
        'MITRE ATT&CK',
        'Docker',
      ],
      'hasCredential': [
        ['Building Agentic AI Applications with Large Language Models', 'NVIDIA Deep Learning Institute', 'https://learn.nvidia.com/certificates?id=1L3uDwKhT7Om1mzfmvUCBQ'],
        ['Generative AI with Diffusion Models', 'NVIDIA Deep Learning Institute', 'https://learn.nvidia.com/certificates?id=mb9MgmUdSK-Dq4dH-lspJw'],
        ['Fundamentals of Deep Learning', 'NVIDIA Deep Learning Institute', 'https://learn.nvidia.com/certificates?id=r5ZCSonXRV6AjtqAWVGRow'],
        ['CCNA: Switching, Routing, and Wireless Essentials', 'Cisco', 'https://www.credly.com/badges/d3c2c599-a13b-4135-9858-9597f3bcd8bc/public_url'],
        ['AWS Academy Graduate - Cloud Foundations', 'Amazon Web Services', 'https://www.credly.com/badges/0f3b35a5-7f1d-41c4-a795-bfcca85dbe39/public_url'],
        ['Python Essentials 1', 'Cisco', 'https://www.credly.com/badges/24d3526c-105d-42b2-8c10-83ed6dab4816/public_url'],
        ['Python Essentials 2', 'Cisco', 'https://www.credly.com/badges/5f92e95e-7c76-4b1d-89ad-d50f73e0b4a7/public_url'],
        ['Introduction to Cybersecurity', 'Cisco', 'https://www.credly.com/badges/dbec3510-adc7-4829-a308-94db07e99b3a/public_url'],
        ['Introduction to Data Science', 'Cisco', 'https://www.credly.com/badges/4624f1cb-aaf3-4c20-b5b1-2efd723d215f/public_url'],
        ['Introduction to IoT', 'Cisco', 'https://www.credly.com/badges/fa35c7b4-7d86-4db5-92d9-3b058c6ce2b6/public_url'],
      ].map(([name, issuer, url]) => ({
        '@type': 'EducationalOccupationalCredential',
        'name': name,
        'credentialCategory': 'badge',
        'url': url,
        'recognizedBy': { '@type': 'Organization', 'name': issuer },
      })),
      'email': ['mailto:mouhib.fahem@enicar.ucar.tn', 'mailto:mouhib.fahem28@gmail.com'],
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://mouhibfahem.cv/#sage100',
      'name': 'Plateforme SaaS Sage 100 Web',
      'applicationCategory': 'BusinessApplication',
      'operatingSystem': 'Web Browser',
      'author': {
        '@id': 'https://mouhibfahem.cv/#person',
      },
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://mouhibfahem.cv/#scoutini',
      'name': 'Scoutini Platform',
      'url': 'https://scoutini.com',
      'applicationCategory': 'SportsApplication',
      'operatingSystem': 'Web Browser',
      'author': {
        '@id': 'https://mouhibfahem.cv/#person',
      },
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://enigov.tn',
      'name': 'EniGov',
      'url': 'https://enigov.tn',
      'applicationCategory': 'GovernanceApplication',
      'operatingSystem': 'Web Browser',
      'author': {
        '@id': 'https://mouhibfahem.cv/#person',
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${sans.variable} ${mono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="512x512" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
      </head>
      <body className="bg-white font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
