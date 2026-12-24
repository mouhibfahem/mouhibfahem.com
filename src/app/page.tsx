import LiveFrame from '@/components/LiveFrame';
import HeroNetwork from '@/components/HeroNetwork';
import HeroTerminal from '@/components/HeroTerminal';
import CommandPalette, { PaletteButton } from '@/components/CommandPalette';
import TunisiaRoute from '@/components/TunisiaRoute';
import Motion from '@/components/Motion';
import Logo from '@/components/Logo';
import KeyboardNav from '@/components/KeyboardNav';
import PingBadge from '@/components/PingBadge';
import CodeSkills from '@/components/CodeSkills';
import StatusBar from '@/components/StatusBar';
import StackFlow from '@/components/StackFlow';
import SectionRail from '@/components/SectionRail';
import TunisClock from '@/components/TunisClock';
import {
  personalData,
  projectsData,
  experienceData,
  skillCategories,
  certificationsData,
  languagesData,
  varResults,
} from '@/data/portfolioData';

const project = (id: string) => projectsData.find((p) => p.id === id)!;
const delegate = experienceData.find((e) => e.id === 'delegue-general')!;

const live = [
  {
    id: 'enigov',
    title: 'EniGov',
    url: 'https://enigov.tn',
    flow: [{ layer: 'client', tech: 'React + Vite' }, { layer: 'api', tech: 'Spring Boot 3' }, { layer: 'données', tech: 'PostgreSQL' }],
    role: 'Porteur du projet, conception et développement',
    text: "J'ai lancé EniGov pendant mon mandat de délégué général. Avant, une réclamation passait par des messages éparpillés et personne ne savait où elle en était. Sur EniGov, l'étudiant dépose sa demande, l'administration la traite, et chacun suit son avancement.",
    tags: project('enigov').tags.filter((t) => !t.includes('.') && t !== 'Production'),
  },
  {
    id: 'scoutini',
    title: 'Scoutini',
    url: 'https://www.scoutini.com',
    flow: [{ layer: 'client', tech: 'React + Tailwind' }, { layer: 'api', tech: 'Node + Express' }, { layer: 'données', tech: 'Prisma + Postgres' }],
    role: 'Fondateur, développement full-stack',
    text: "Scoutini réunit mes deux passions, le logiciel et le football. Un jeune joueur y crée son CV football avec ses vidéos, et les recruteurs, académies et clubs tunisiens peuvent le trouver et lui proposer un essai.",
    tags: project('scoutini').tags,
  },
];

const work = [
  {
    title: 'SOC de laboratoire',
    field: 'Cybersécurité',
    when: '2026, équipe de 4',
    text: "Une chaîne complète de détection d'intrusions sur 6 machines virtuelles et 2 réseaux isolés : Suricata et Zeek côté réseau, Wazuh côté hôte, corrélation dans Splunk, tableaux de bord Grafana. Les attaques simulées depuis Kali sont rattachées à MITRE ATT&CK.",
    tags: project('soc-lab').tags,
  },
  {
    title: 'Smart Healthcare',
    field: 'Architecture',
    when: '2026',
    text: "Une plateforme e-santé qui fait cohabiter SOAP, REST, GraphQL et gRPC dans une même architecture orientée services, avec 25 tests d'intégration et un déploiement Docker sur Render.",
    tags: project('smart-healthcare').tags,
    href: project('smart-healthcare').liveUrl,
  },
  {
    title: 'Logiciel comptable SaaS',
    field: 'SaaS',
    when: 'Stage Clickovate, 2026',
    text: 'Des modules comptables (plan comptable, journaux, écritures, Grand-Livre, balances) pour une plateforme destinée à remplacer Sage 100. Stage noté 19/20.',
    tags: ['Next.js', 'Node.js', 'Prisma', 'PostgreSQL'],
  },
  {
    title: 'BengoDelivery',
    field: 'Mobile',
    when: '2025',
    text: 'Une application Android de suivi des livraisons, deux parcours (contrôleur, livreur), une API Spring Boot 3 sécurisée par JWT et des notifications Firebase.',
    tags: ['Android', 'Spring Boot 3', 'Oracle', 'Firebase'],
  },
  {
    title: 'Mini ERP en Java',
    field: 'Logiciel',
    when: '2025',
    text: 'Clients, commandes, articles et factures, conçus en programmation orientée objet avec des design patterns.',
    tags: ['Java', 'POO'],
  },
];

const varFacts = [
  {
    title: 'Vérifier les explications',
    text: "Quand on cache les 20 % de l'image que Grad-CAM désigne, la confiance sur le type de faute chute de 21 points, contre 13 avec le même cache déplacé ailleurs. En moyenne, la carte montre bien ce qui compte pour lui.",
  },
  {
    title: 'Les cartons rouges manquent',
    text: "27 rouges seulement pour l'entraînement, et aucun des 5 du test n'est retrouvé. Nous avons cherché 34 rouges de plus dans de vrais matchs : le gain n'est pas encore démontré.",
  },
  {
    title: 'La saison actuelle est plus dure',
    text: 'Sur 15 actions de 2025/26, le type est juste 5 fois sur 15 et la sanction 4 fois sur 13. Les vidéos d\'entraînement datent de 2014 à 2017 : c\'est notre prochain chantier.',
  },
];
const fr = (n: number) => n.toFixed(2).replace('.', ',');
const scale = (n: number) => `${(n / 0.42) * 100}%`;

const route = [
  { place: 'Ben Guerdane', hash: '2f1a9c3', msg: 'bac: mathématiques, mention', when: '2022', what: 'Baccalauréat Mathématiques, avec mention', school: 'Lycée Ben Guerdane' },
  { place: 'Monastir', hash: '7be04d1', msg: 'prépa: maths-physique', when: '2022 à 2024', what: 'Classes préparatoires Mathématiques-Physique', school: 'Faculté des Sciences de Monastir' },
  { place: 'Tunis', hash: 'c4e8a12', msg: 'ingénieur: génie informatique', when: '2024 à 2027', what: "Cycle d'ingénieur en génie informatique", school: "École Nationale d'Ingénieurs de Carthage" },
];

// Pour chaque compétence, les projets qui l'utilisent (affichés dans l'onglet projets.md).
const allProjects = [...live, { title: 'VAR explicable', tags: project('var').tags }, ...work].map((p) => ({ title: p.title, tags: p.tags.map((t) => t.toLowerCase()) }));
const skillUses: Record<string, string[]> = Object.fromEntries(
  skillCategories
    .flatMap((c) => c.skills.map((k) => k.name))
    .map((k) => [k, allProjects.filter((p) => p.tags.includes(k.toLowerCase())).map((p) => p.title)] as const)
    .filter(([, ps]) => ps.length > 0),
);

const certOrder = [
  'nvidia-agentic-ai',
  'nvidia-diffusion-models',
  'nvidia-deep-learning',
  'ccna',
  'aws-cloud-foundations',
  'intro-cybersecurity',
  'python-essentials-2',
  'python-essentials-1',
  'intro-data-science',
  'intro-iot',
  'github',
];
const certs = certOrder.map((id) => certificationsData.find((c) => c.id === id)!).filter(Boolean);
const [topCerts, moreCerts] = [certs.slice(0, 4), certs.slice(4)];

const facts = [
  { value: '800', label: 'élèves ingénieurs représentés' },
  { value: '2', label: 'plateformes en production' },
  { value: '11', label: 'certifications vérifiables' },
  { value: '2', label: 'stages en entreprise' },
];

const orgs = [
  { name: 'ENICarthage', note: "École d'ingénieurs" },
  { name: 'NVIDIA', note: '3 certificats DLI' },
  { name: 'Cisco', note: 'CCNA et 5 badges' },
  { name: 'AWS', note: 'Cloud Foundations' },
  { name: 'Clickovate', note: 'Stage, noté 19/20' },
  { name: 'Tunisie Telecom', note: 'Stage réseau' },
];


function SectionTitle({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 className="reveal text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Aller au contenu
      </a>

      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-night/95 backdrop-blur-md">
        <nav className="wrap flex items-center justify-between py-4 text-white">
          <a href="#" className="group flex items-center gap-3 text-lg font-semibold tracking-tight">
            <Logo className="h-8 w-8 transition-transform duration-200 group-hover:-rotate-6" />
            Mouhib Fahem
          </a>
          <div className="flex items-center gap-6 text-[15px] text-white/70">
            <a href="#enigov" className="hidden transition-colors hover:text-white sm:inline">EniGov</a>
            <a href="#scoutini" className="hidden transition-colors hover:text-white sm:inline">Scoutini</a>
            <a href="#delegue" className="hidden transition-colors hover:text-white md:inline">Délégué</a>
            <a href="#var" className="hidden transition-colors hover:text-white lg:inline">VAR</a>
            <a href="#projets" className="hidden transition-colors hover:text-white md:inline">Projets</a>
            <a href="#parcours" className="hidden transition-colors hover:text-white lg:inline">Parcours</a>
            <PaletteButton />
            <a href="#contact" className="press rounded-full bg-white px-4 py-1.5 font-medium text-night hover:bg-white/90">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <SectionRail />
      <CommandPalette />
      <Motion />
      <KeyboardNav />

      <main id="main">
        {/* Présentation */}
        <section id="top" className="relative -mt-[69px] overflow-hidden bg-night pt-[69px] text-white">
          <HeroNetwork />
          <div className="wrap relative grid items-end gap-6 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[1.15fr_1fr]">
            <div className="self-center pb-6 pt-16 lg:pb-24 lg:pt-10">
              <div className="enter flex flex-wrap items-center gap-x-5 gap-y-3">
                <p className="inline-flex rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-sm text-white/75">
                  Élève ingénieur en génie informatique, ENICarthage
                </p>
                <TunisClock />
              </div>
              {/* Pas d'animation d'entrée sur le nom : c'est l'élément principal, il doit s'afficher tout de suite */}
              <h1
                className="mt-7 text-[clamp(3.75rem,9vw,8.25rem)] font-semibold leading-[0.9] tracking-[-0.04em]"
              >
                <span className="outline-text">Mouhib</span>
                <br />
                Fahem
              </h1>
              <p className="enter mt-8 max-w-xl text-xl leading-relaxed text-white/80" style={{ animationDelay: '120ms' }}>
                Élève ingénieur en dernière année de génie informatique à l&apos;École Nationale d&apos;Ingénieurs de
                Carthage, j&apos;y suis délégué général des 800 étudiants. Porteur d&apos;EniGov et fondateur de
                Scoutini, je conçois et déploie des applications web de bout en bout.
              </p>
              <div className="enter mt-10 flex flex-wrap gap-3" style={{ animationDelay: '180ms' }}>
                <a href={personalData.cvPath} data-magnetic className="btn magnetic bg-white text-night hover:bg-white/90">
                  Télécharger mon CV
                </a>
                <a href="#enigov" className="btn text-white ring-1 ring-white/25 hover:bg-white/[0.06] hover:ring-white/50">
                  Voir mes plateformes
                </a>
              </div>
            </div>
            <div className="enter relative mx-auto mb-10 w-full max-w-[24rem] self-center lg:ml-auto xl:my-12" style={{ animationDelay: '100ms' }}>
              <figure data-tilt className="tilt relative overflow-hidden rounded-[28px] border border-white/10 shadow-[0_40px_100px_-40px_rgba(74,124,255,0.55)]">
                <img
                  src="/mouhib-studio.webp"
                  alt="Portrait de Mouhib Fahem en veste en cuir noire"
                  width={864}
                  height={1152}
                  className="block aspect-[3/4] w-full object-cover"
                />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night/70 to-transparent" />
                <div aria-hidden className="tilt-sheen absolute inset-0" />
                <figcaption className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-night/70 px-3 py-1 text-xs text-white/85 ring-1 ring-white/10 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
                  Ben Guerdane, Tunis
                </figcaption>
              </figure>
              <div className="enter relative z-30 -mt-24 flex justify-center xl:-ml-24 xl:-mt-12 xl:block" style={{ animationDelay: '400ms' }}>
                <HeroTerminal />
              </div>
            </div>
          </div>
          <div className="relative border-t border-white/10 bg-night/60 backdrop-blur-sm">
            <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
              {facts.map((f, i) => (
                <div key={f.label} className={`py-8 ${i % 2 ? 'pl-6' : ''} ${i > 0 ? 'lg:border-l lg:border-white/10 lg:pl-8' : ''}`}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span data-count={f.value} className="block text-4xl font-semibold tabular-nums tracking-tight sm:text-5xl">{f.value}</span>
                    <span className="mt-2 block text-sm text-white/60">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Organismes */}
        <section aria-labelledby="orgs" className="border-b border-white/10 bg-night pb-16 text-white">
          <div className="wrap">
            <h2 id="orgs" className="pt-14 text-lg font-medium text-white/60">Formé, certifié et passé en stage chez</h2>
            <ul className="mt-6 grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-3 lg:grid-cols-6">
              {orgs.map((o) => (
                <li key={o.name} className="flex h-24 flex-col items-center justify-center border-b border-r border-white/10 px-3 text-center transition-colors duration-200 hover:bg-white/[0.04]">
                  <span className="font-display text-xl font-semibold tracking-tight">{o.name}</span>
                  <span className="mt-1 text-xs text-white/50">{o.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Plateformes en ligne */}
        <div className="overflow-hidden bg-abyss text-white">
          <div className="wrap pt-24 sm:pt-32">
            <h2 className="reveal max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Deux plateformes que j&apos;ai construites, en ligne aujourd&apos;hui.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/60">
              Lancez la démo pour utiliser les vrais sites, en direct, sans quitter cette page.
            </p>
          </div>
        {live.map((p) => (
          <section key={p.id} id={p.id} className="scroll-mt-16 py-20 sm:py-28">
            <div className="wrap">
              <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
                <div>
                  <PingBadge url={p.url} />
                  <h3 className="mt-5 text-6xl font-semibold tracking-[-0.04em] sm:text-7xl">{p.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-white/75">{p.text}</p>
                </div>
                <dl className="grid content-end gap-6 sm:grid-cols-2 lg:pb-2">
                  <div className="border-t border-white/10 pt-4">
                    <dt className="text-sm text-white/50">Mon rôle</dt>
                    <dd className="mt-1 text-white">{p.role}</dd>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <dt className="text-sm text-white/50">Adresse</dt>
                    <dd className="mt-1">
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="link-light text-white">
                        {p.url.replace(/^https:\/\/(www\.)?/, '')}
                      </a>
                    </dd>
                  </div>
                  <div className="border-t border-white/10 pt-4 sm:col-span-2">
                    <dt className="text-sm text-white/50">Architecture</dt>
                    <dd className="mt-3">
                      <StackFlow steps={p.flow} />
                    </dd>
                  </div>
                  <div className="border-t border-white/10 pt-4 sm:col-span-2">
                    <dt className="text-sm text-white/50">Technologies</dt>
                    <dd className="mt-3 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-md bg-white/[0.06] px-2.5 py-1 text-sm text-white/80 ring-1 ring-white/10">
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="mt-14">
                <LiveFrame url={p.url} title={p.title} preview={`/projects/${p.id}.jpg`} />
              </div>
            </div>
          </section>
        ))}
        </div>

        {/* Délégué */}
        <section id="delegue" className="scroll-mt-16 py-24 sm:py-32">
          <div className="wrap grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <div className="relative">
              <img
                src="/mouhib-costume.webp"
                alt="Mouhib Fahem en costume, délégué général des étudiants"
                width={900}
                height={1200}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_15%]"
              />
              <div className="absolute -bottom-8 right-4 rounded-2xl bg-night px-7 py-6 text-white shadow-frame sm:-right-8">
                <p className="text-6xl font-semibold tracking-tighter">800</p>
                <p className="mt-1 max-w-[11rem] text-sm text-white/70">élèves ingénieurs que je représente</p>
              </div>
            </div>
            <div className="pt-6 lg:pt-0">
              <h2 className="reveal text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Délégué général des étudiants</h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/85">
                <p>
                  Depuis 2024, je porte la voix des étudiants de l&apos;ENICarthage auprès de l&apos;administration et
                  de la direction de l&apos;école, et je siège au Conseil Scientifique.
                </p>
                <p>
                  Avec la déléguée générale adjointe, je coordonne les délégués de classe de toutes les filières :
                  faire remonter les problèmes, les défendre devant la direction et suivre leur résolution.
                  C&apos;est de ce travail qu&apos;est né EniGov.
                </p>
              </div>
              <dl className="mt-10 grid gap-6 sm:grid-cols-2">
                <div className="border-t border-line pt-4">
                  <dt className="font-semibold text-ink">Conseil Scientifique</dt>
                  <dd className="mt-1 text-muted">Membre élu, représentant des étudiants</dd>
                </div>
                <div className="border-t border-line pt-4">
                  <dt className="font-semibold text-ink">Microsoft Tech Club</dt>
                  <dd className="mt-1 text-muted">Secrétaire général, de 2024 à 2026</dd>
                </div>
              </dl>
              {delegate.docUrl && (
                <a
                  href={delegate.docUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-10 bg-night text-white hover:bg-navy"
                >
                  Voir l&apos;attestation de remerciements
                </a>
              )}
            </div>
          </div>
        </section>

        {/* VAR explicable */}
        <section id="var" className="scroll-mt-16 overflow-hidden bg-abyss py-24 text-white sm:py-32">
          <div className="wrap">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
              <div>
                <p className="inline-flex rounded-full bg-sky/10 px-3 py-1 text-sm font-medium text-sky">Intelligence artificielle, en cours</p>
                <h2 className="reveal mt-5 text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">VAR explicable</h2>
                <p className="mt-5 text-lg leading-relaxed text-white/75">
                  Une action, plusieurs caméras, une décision à justifier. Notre système regarde tous les angles, propose
                  le type de faute et la sanction, puis montre l&apos;endroit de l&apos;image qui l&apos;a convaincu.
                </p>
              </div>
              <dl className="grid content-end gap-6 sm:grid-cols-2 lg:pb-2">
                <div className="border-t border-white/10 pt-4">
                  <dt className="text-sm text-white/60">Équipe</dt>
                  <dd className="mt-1 text-white">4 élèves ingénieurs, ENICarthage</dd>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <dt className="text-sm text-white/60">Données</dt>
                  <dd className="mt-1 text-white">SoccerNet-MVFoul, vidéos obtenues sous accord de confidentialité avec KAUST</dd>
                </div>
                <div className="border-t border-white/10 pt-4 sm:col-span-2">
                  <dt className="text-sm text-white/60">Architecture</dt>
                  <dd className="mt-3">
                    <StackFlow steps={[{ layer: 'entrée', tech: '1 à 4 angles' }, { layer: 'modèle', tech: 'MViT-v2-S' }, { layer: 'sortie', tech: 'Faute + sanction' }]} />
                  </dd>
                </div>
                <div className="border-t border-white/10 pt-4 sm:col-span-2">
                  <dt className="text-sm text-white/60">Technologies</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {project('var').tags.map((t) => (
                      <span key={t} className="rounded-md bg-white/[0.06] px-2.5 py-1 text-sm text-white/80 ring-1 ring-white/10">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-24 grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">Neuf modèles, un même test</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-white/70">
                  Score sur 251 actions jamais vues, moyenne du type et de la sanction, où chaque classe compte autant.
                  Le meilleur est le seul à lire le mouvement.
                </p>
                <div className="mt-8 grid grid-cols-[6.5rem_1fr_2.5rem] gap-x-3 text-sm sm:grid-cols-[9.5rem_1fr_2.5rem]">
                  <div className="relative col-start-2 h-11 text-xs text-white/70">
                    <span className="absolute bottom-1 -translate-x-1/2 whitespace-nowrap text-center" style={{ left: scale(varResults.chance) }}>
                      Hasard
                      <br />
                      {fr(varResults.chance)}
                    </span>
                    <span className="absolute bottom-1 -translate-x-1/2 whitespace-nowrap text-center" style={{ left: scale(varResults.reference) }}>
                      VARS, publié
                      <br />
                      {fr(varResults.reference)}
                    </span>
                  </div>
                </div>
                <ul className="text-sm">
                  {varResults.models.map((m, i) => (
                    <li key={m.name} className="grid grid-cols-[6.5rem_1fr_2.5rem] items-center gap-x-3 sm:grid-cols-[9.5rem_1fr_2.5rem]">
                      <span className={i === 0 ? 'font-semibold text-white' : 'text-white/80'}>
                        {m.name} <span className="hidden font-normal text-white/60 sm:inline">{m.kind}</span>
                      </span>
                      <span aria-hidden className="relative block py-2.5">
                        <span className={`block h-3 rounded-r ${i === 0 ? 'bg-sky' : 'bg-white/25'}`} style={{ width: scale(m.score) }} />
                        {[varResults.chance, varResults.reference].map((r) => (
                          <span key={r} className="absolute inset-y-0 w-px bg-white/45" style={{ left: scale(r) }} />
                        ))}
                      </span>
                      <span className="text-right font-mono tabular-nums text-white/85">{fr(m.score)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">Ce que les tests nous ont appris</h3>
                <dl className="mt-6">
                  {varFacts.map((f) => (
                    <div key={f.title} className="border-t border-white/10 py-5">
                      <dt className="text-lg font-semibold">{f.title}</dt>
                      <dd className="mt-2 leading-relaxed text-white/75">{f.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Autres projets */}
        <section id="projets" className="scroll-mt-16 bg-surface py-24 sm:py-32">
          <div className="wrap">
            <SectionTitle title="Autres projets" intro="Cybersécurité, architecture logicielle, mobile : ce que j'ai construit en cours, en stage et en équipe." />
            <ul className="mt-14 border-t border-ink/80">
              {work.map((w) => (
                <li key={w.title} className="grid gap-4 border-b border-ink/10 py-9 transition-colors duration-200 hover:bg-white md:grid-cols-[16rem_1fr_14rem] md:gap-10 md:px-4">
                  <div>
                    <p className="mb-3 inline-flex rounded-full bg-navy/[0.07] px-2.5 py-0.5 text-sm font-medium text-navy">{w.field}</p>
                    <h3 className="text-2xl font-semibold tracking-tight text-ink">{w.title}</h3>
                    <p className="mt-1 text-sm text-muted">{w.when}</p>
                  </div>
                  <p className="max-w-2xl leading-relaxed text-ink">{w.text}</p>
                  <div className="text-sm leading-relaxed text-muted md:text-right">
                    <p>{w.tags.join(', ')}</p>
                    {w.href && (
                      <a href={w.href} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block font-medium">
                        Voir la démo
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Parcours */}
        <section id="parcours" className="scroll-mt-16 bg-night py-24 text-white sm:py-32">
          <div className="wrap">
            <h2 className="reveal text-4xl font-semibold tracking-tight sm:text-5xl">De Ben Guerdane à Tunis</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
              Je suis né en 2003 à Ben Guerdane, dans le sud-est tunisien. Trois villes, trois sauts.
            </p>
            <div className="mt-12 overflow-x-auto rounded-xl border border-white/10 bg-[#0B1424] px-5 py-4 font-mono text-[13px] leading-6">
              <p>
                <span className="text-sky">~ $ </span>traceroute tunis
              </p>
              <p className="text-white/60">traceroute vers tunis (ENICarthage), 3 sauts maximum</p>
              {route.map((r, i) => (
                <p key={r.place} className="whitespace-pre text-white/75">
                  {` ${i + 1}  `}
                  <span className="text-white">{r.place.toLowerCase().replace(/\s+/g, '-').padEnd(14)}</span>
                  <span className="text-sky">{r.when.replace(' à ', '-').padEnd(12)}</span>
                  {r.msg}
                  {i === route.length - 1 && <span className="text-emerald-400">{'   ✓ destination atteinte'}</span>}
                </p>
              ))}
            </div>
            <div className="mt-14">
              <TunisiaRoute hops={route} />
            </div>
            <div className="mt-20 grid gap-10 border-t border-white/10 pt-12 md:grid-cols-2">
              {experienceData
                .filter((e) => e.type === 'Stage')
                .map((e) => (
                  <div key={e.id}>
                    <p className="text-white/60">{e.period}</p>
                    <p className="mt-2 text-xl font-semibold">
                      {e.role}, {e.organization}
                    </p>
                    <p className="mt-2 leading-relaxed text-white/80">{e.bullets[0]}</p>
                    {e.score && (
                      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
                        <span className="font-semibold">{e.score.replace(/\s/g, '')}</span> note de stage, avec les félicitations de l&apos;entreprise
                      </p>
                    )}
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="scroll-mt-16 py-24 sm:py-32">
          <div className="wrap">
            <SectionTitle title="Certifications" intro="Toutes vérifiables en ligne, sur Credly ou auprès de NVIDIA." />
            <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {topCerts.map((c) => (
                <li key={c.id}>
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="lift flex h-full flex-col rounded-xl border border-line bg-white p-4 pb-6">
                    <span className="flex h-36 items-center justify-center rounded-lg bg-surface">
                      {c.image && <img src={c.image} alt="" width={96} height={96} className="h-24 w-24 object-contain" />}
                    </span>
                    <p className="mt-6 px-2 text-lg font-semibold leading-snug tracking-tight text-ink">{c.title}</p>
                    <p className="mt-2 px-2 text-sm text-muted">
                      {c.issuer}, {c.date.toLowerCase()}
                    </p>
                    <span className="mt-auto px-2 pt-6 text-sm font-medium text-blue">Vérifier le certificat</span>
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {moreCerts.map((c) => (
                <li key={c.id}>
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-lg p-3 transition-colors duration-150 hover:bg-surface">
                    {c.image ? (
                      <img src={c.image} alt="" width={48} height={48} className="h-12 w-12 shrink-0 object-contain" />
                    ) : (
                      <span className="h-12 w-12 shrink-0" />
                    )}
                    <span>
                      <span className="block font-medium text-ink">{c.title}</span>
                      <span className="block text-sm text-muted">{c.issuer.split(' × ')[0]}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Compétences */}
        <section id="competences" className="scroll-mt-16 bg-abyss py-24 text-white sm:py-32">
          <div className="wrap grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <h2 className="reveal text-4xl font-semibold tracking-tight sm:text-5xl">Compétences</h2>
              <p className="mt-5 text-lg leading-relaxed text-white/65">
                Du back-end au réseau, en passant par la sécurité et l&apos;IA : les outils avec lesquels je construis.
              </p>
              <dl className="mt-10 space-y-5 border-t border-white/10 pt-6">
                {languagesData.map((l) => (
                  <div key={l.name} className="flex items-baseline justify-between gap-4">
                    <dt className="text-white">{l.name}</dt>
                    <dd className="text-sm text-white/55">{l.level.split(' (')[0]}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <CodeSkills
              groups={skillCategories.map((c) => ({
                key: c.category
                  .normalize('NFD')
                  .replace(/[\u0300-\u036f]/g, '')
                  .split(/[^A-Za-z]+/)
                  .filter(Boolean)
                  .map((w, i) => (i ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()))
                  .join(''),
                items: c.skills.map((k) => k.name),
              }))}
              uses={skillUses}
            />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-night pt-24 text-white sm:pt-32">
          <div aria-hidden className="glow absolute -right-40 -top-40 h-[36rem] w-[36rem] opacity-60" />
          <div className="wrap relative">
            <h2 className="reveal max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl">
              Un projet, une question, une opportunité ? Écrivez-moi.
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-white/70">Je réponds rapidement, par email ou sur LinkedIn.</p>
            <div className="mt-12 flex flex-wrap gap-3">
              <a href={`mailto:${personalData.email}`} data-magnetic className="btn magnetic bg-white text-night hover:bg-white/90">
                Écrire un email
              </a>
              <a href={personalData.cvPath} className="btn text-white ring-1 ring-white/25 hover:bg-white/[0.06] hover:ring-white/50">
                Télécharger mon CV
              </a>
            </div>
            <dl className="mt-20 grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Email', personalData.email, `mailto:${personalData.email}`],
                ['Téléphone', personalData.phone, `tel:${personalData.phone.replace(/\s+/g, '')}`],
                ['LinkedIn', personalData.linkedinDisplay, personalData.linkedin],
                ['GitHub', 'github.com/mouhibfahem', personalData.github],
              ].map(([k, v, href]) => (
                <div key={k} className="border-b border-white/10 py-8 lg:border-b-0">
                  <dt className="text-sm text-white/50">{k}</dt>
                  <dd className="mt-2">
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="link-light break-all text-lg">
                      {v}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <footer className="relative mt-16 border-t border-white/10">
            <div className="wrap flex flex-wrap justify-between gap-4 py-8 text-sm text-white/50">
              <p>© {new Date().getFullYear()} Mouhib Fahem</p>
              <p>{personalData.location}</p>
            </div>
            <p aria-hidden data-text="Mouhib Fahem" className="wordmark select-none overflow-hidden whitespace-nowrap text-center text-[13.5vw] font-semibold leading-[0.8] tracking-[-0.05em] text-white/[0.05]"></p>
            <StatusBar />
          </footer>
        </section>
      </main>
    </>
  );
}
