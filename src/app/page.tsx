import LiveFrame from '@/components/LiveFrame';
import {
  personalData,
  projectsData,
  experienceData,
  skillCategories,
  certificationsData,
  languagesData,
} from '@/data/portfolioData';

const project = (id: string) => projectsData.find((p) => p.id === id)!;
const delegate = experienceData.find((e) => e.id === 'delegue-general')!;

const live = [
  {
    id: 'enigov',
    title: 'EniGov',
    url: 'https://enigov.tn',
    role: 'Porteur du projet, conception et développement',
    text: "J'ai lancé EniGov pendant mon mandat de délégué général. Avant, une réclamation passait par des messages éparpillés et personne ne savait où elle en était. Sur EniGov, l'étudiant dépose sa demande, l'administration la traite, et chacun suit son avancement.",
    tags: project('enigov').tags.filter((t) => !t.includes('.') && t !== 'Production'),
  },
  {
    id: 'scoutini',
    title: 'Scoutini',
    url: 'https://www.scoutini.com',
    role: 'Fondateur, développement full-stack',
    text: "Scoutini réunit mes deux passions, le logiciel et le football. Un jeune joueur y crée son CV football avec ses vidéos, et les recruteurs, académies et clubs tunisiens peuvent le trouver et lui proposer un essai.",
    tags: project('scoutini').tags,
  },
];

const work = [
  {
    title: 'SOC de laboratoire',
    when: '2026, équipe de 4',
    text: "Une chaîne complète de détection d'intrusions sur 6 machines virtuelles et 2 réseaux isolés : Suricata et Zeek côté réseau, Wazuh côté hôte, corrélation dans Splunk, tableaux de bord Grafana. Les attaques simulées depuis Kali sont rattachées à MITRE ATT&CK.",
    tags: project('soc-lab').tags,
  },
  {
    title: 'Smart Healthcare',
    when: '2026',
    text: "Une plateforme e-santé qui fait cohabiter SOAP, REST, GraphQL et gRPC dans une même architecture orientée services, avec 25 tests d'intégration et un déploiement Docker sur Render.",
    tags: project('smart-healthcare').tags,
    href: project('smart-healthcare').liveUrl,
  },
  {
    title: 'Logiciel comptable SaaS',
    when: 'Stage Clickovate, 2026',
    text: 'Des modules comptables (plan comptable, journaux, écritures, Grand-Livre, balances) pour une plateforme destinée à remplacer Sage 100. Stage noté 19/20.',
    tags: ['Next.js', 'Node.js', 'Prisma', 'PostgreSQL'],
  },
  {
    title: 'BengoDelivery',
    when: '2025',
    text: 'Une application Android de suivi des livraisons, deux parcours (contrôleur, livreur), une API Spring Boot 3 sécurisée par JWT et des notifications Firebase.',
    tags: ['Android', 'Spring Boot 3', 'Oracle', 'Firebase'],
  },
  {
    title: 'Mini ERP en Java',
    when: '2025',
    text: 'Clients, commandes, articles et factures, conçus en programmation orientée objet avec des design patterns.',
    tags: ['Java', 'POO'],
  },
];

const route = [
  { place: 'Ben Guerdane', when: '2022', what: 'Baccalauréat Mathématiques, avec mention', school: 'Lycée Ben Guerdane' },
  { place: 'Monastir', when: '2022 à 2024', what: 'Classes préparatoires Mathématiques-Physique', school: 'Faculté des Sciences de Monastir' },
  { place: 'Tunis', when: '2024 à 2027', what: "Cycle d'ingénieur en génie informatique", school: "École Nationale d'Ingénieurs de Carthage" },
];

const certOrder = [
  'ccna',
  'aws-cloud-foundations',
  'nvidia-agentic-ai',
  'nvidia-diffusion-models',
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
  { value: 'Délégué général', label: 'des étudiants de l’ENICarthage' },
  { value: '2 plateformes', label: 'en ligne, EniGov et Scoutini' },
  { value: '10 certifications', label: 'dont Cisco CCNA, AWS et NVIDIA' },
  { value: 'Promotion 2027', label: 'dernière année du cycle d’ingénieur' },
];

function SectionTitle({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{title}</h2>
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

      <header className="absolute inset-x-0 top-0 z-20">
        <nav className="wrap flex items-center justify-between py-6 text-white">
          <a href="#" className="text-lg font-semibold tracking-tight">Mouhib Fahem</a>
          <div className="flex items-center gap-6 text-[15px] text-white/75">
            <a href="#enigov" className="hidden hover:text-white sm:inline">EniGov</a>
            <a href="#scoutini" className="hidden hover:text-white sm:inline">Scoutini</a>
            <a href="#projets" className="hidden hover:text-white md:inline">Projets</a>
            <a href="#delegue" className="hidden hover:text-white md:inline">Délégué</a>
            <a href="#parcours" className="hidden hover:text-white md:inline">Parcours</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </nav>
      </header>

      <main id="main">
        {/* Présentation */}
        <section className="relative overflow-hidden bg-night text-white">
          <div className="wrap grid min-h-[100svh] items-center gap-12 pb-16 pt-32 lg:grid-cols-[1.25fr_1fr] lg:pb-20">
            <div>
              <p className="enter text-lg text-white/70">Élève ingénieur en génie informatique, ENICarthage</p>
              <h1 className="enter mt-4 text-6xl font-semibold leading-[0.95] tracking-tighter sm:text-8xl" style={{ animationDelay: '60ms' }}>
                Mouhib Fahem
              </h1>
              <p className="enter mt-8 max-w-xl text-xl leading-relaxed text-white/85" style={{ animationDelay: '120ms' }}>
                Je développe des applications web complètes et je représente les étudiants de mon école.
                J&apos;ai lancé EniGov et fondé Scoutini, deux plateformes en ligne aujourd&apos;hui.
              </p>
              <div className="enter mt-10 flex flex-wrap gap-3" style={{ animationDelay: '180ms' }}>
                <a href={personalData.cvPath} className="btn bg-white text-night hover:bg-white/90">
                  Télécharger mon CV
                </a>
                <a href="#enigov" className="btn text-white ring-1 ring-white/30 hover:ring-white/60">
                  Voir mes plateformes
                </a>
              </div>
            </div>
            <div className="enter relative mx-auto w-full max-w-sm lg:max-w-none" style={{ animationDelay: '120ms' }}>
              <img
                src="/mouhibfh.jpg"
                alt="Portrait de Mouhib Fahem"
                width={600}
                height={800}
                className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
              />
            </div>
          </div>
          <div className="border-t border-white/10">
            <dl className="wrap grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4">
              {facts.map((f) => (
                <div key={f.value} className="pr-6">
                  <dt className="text-xl font-semibold">{f.value}</dt>
                  <dd className="mt-1 text-sm text-white/60">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {live.map((p, i) => (
          <section key={p.id} id={p.id} className={`scroll-mt-4 py-24 sm:py-32 ${i % 2 ? 'bg-surface' : ''}`}>
            <div className="wrap">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-end lg:gap-16">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full bg-teal/10 px-3 py-1 text-sm font-medium text-teal">
                    <span className="h-2 w-2 rounded-full bg-teal" aria-hidden />
                    En ligne
                  </p>
                  <h2 className="mt-5 text-5xl font-semibold tracking-tighter text-ink sm:text-7xl">{p.title}</h2>
                  <p className="mt-3 text-lg text-muted">{p.role}</p>
                </div>
                <div>
                  <p className="text-lg leading-relaxed text-ink">{p.text}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{p.tags.join(', ')}</p>
                </div>
              </div>
              <div className="mt-12">
                <LiveFrame url={p.url} title={p.title} />
              </div>
            </div>
          </section>
        ))}

        {/* Délégué */}
        <section id="delegue" className="scroll-mt-4 bg-surface py-24 sm:py-32">
          <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <p className="text-[7rem] font-semibold leading-none tracking-tighter text-navy sm:text-[10rem]">800</p>
              <p className="mt-4 max-w-xs text-xl text-ink">élèves ingénieurs que je représente à l&apos;ENICarthage</p>
            </div>
            <div>
              <h2 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Délégué général des étudiants</h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink">
                <p>
                  Depuis 2024, je porte la voix des étudiants auprès de l&apos;administration et de la
                  direction de l&apos;école, et je siège au Conseil Scientifique.
                </p>
                <p>
                  Avec la déléguée générale adjointe, je coordonne les délégués de classe de toutes les
                  filières : faire remonter les problèmes, les défendre devant la direction et suivre
                  leur résolution. C&apos;est de ce travail qu&apos;est né EniGov.
                </p>
                <p>
                  L&apos;école m&apos;a remis une attestation officielle de remerciements pour cet engagement.
                  De 2024 à 2026, j&apos;ai aussi été secrétaire général du Microsoft Tech Club ENICarthage.
                </p>
              </div>
              {delegate.docUrl && (
                <a href={delegate.docUrl} target="_blank" rel="noopener noreferrer" className="link mt-8 inline-block font-medium">
                  Voir l&apos;attestation de remerciements
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Autres projets */}
        <section id="projets" className="scroll-mt-4 py-24 sm:py-32">
          <div className="wrap">
            <SectionTitle title="Autres projets" intro="Cybersécurité, architecture logicielle, mobile : ce que j'ai construit en cours, en stage et en équipe." />
            <ul className="mt-14 border-t border-ink">
              {work.map((w) => (
                <li key={w.title} className="grid gap-4 border-b border-line py-9 md:grid-cols-[16rem_1fr_14rem] md:gap-10">
                  <div>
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
        <section id="parcours" className="scroll-mt-4 bg-night py-24 text-white sm:py-32">
          <div className="wrap">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">De Ben Guerdane à Tunis</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
              Je suis né en 2003 à Ben Guerdane, dans le sud-est tunisien. Trois villes, trois étapes.
            </p>
            <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
              <span aria-hidden className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-white/20 md:left-2 md:right-8 md:top-[7px] md:h-px md:w-auto" />
              {route.map((r) => (
                <li key={r.place} className="relative pl-10 md:pl-0 md:pt-12">
                  <span aria-hidden className="absolute left-0 top-1 h-4 w-4 rounded-full border-2 border-white bg-night md:top-0" />
                  <p className="text-4xl font-semibold tracking-tight">{r.place}</p>
                  <p className="mt-2 text-white/60">{r.when}</p>
                  <p className="mt-5 text-lg">{r.what}</p>
                  <p className="mt-1 text-white/60">{r.school}</p>
                </li>
              ))}
            </ol>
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
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="scroll-mt-4 py-24 sm:py-32">
          <div className="wrap">
            <SectionTitle title="Certifications" intro="Toutes vérifiables en ligne, sur Credly ou auprès de NVIDIA." />
            <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {topCerts.map((c) => (
                <li key={c.id}>
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="lift flex h-full flex-col rounded-xl border border-line bg-white p-7">
                    {c.image && <img src={c.image} alt="" width={96} height={96} className="h-24 w-24 object-contain" />}
                    <p className="mt-6 text-xl font-semibold leading-snug tracking-tight text-ink">{c.title}</p>
                    <p className="mt-2 text-muted">
                      {c.issuer}, {c.date.toLowerCase()}
                    </p>
                    <span className="mt-auto pt-6 text-sm font-medium text-blue">Vérifier</span>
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
        <section id="competences" className="scroll-mt-4 bg-surface py-24 sm:py-32">
          <div className="wrap">
            <SectionTitle title="Compétences" />
            <dl className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {skillCategories.map((s) => (
                <div key={s.category} className="border-t border-ink/15 pt-5">
                  <dt className="font-semibold text-ink">{s.category}</dt>
                  <dd className="mt-2 leading-relaxed text-muted">{s.skills.map((k) => k.name).join(', ')}</dd>
                </div>
              ))}
              <div className="border-t border-ink/15 pt-5">
                <dt className="font-semibold text-ink">Langues</dt>
                <dd className="mt-2 leading-relaxed text-muted">
                  {languagesData.map((l) => `${l.name} (${l.level.split(' (')[0].replace('Niveau ', '').toLowerCase()})`).join(', ')}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-4 bg-night py-24 text-white sm:py-32">
          <div className="wrap">
            <h2 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tighter sm:text-7xl">
              Un projet, une question, une opportunité ? Écrivez-moi.
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-white/70">Je réponds rapidement, par email ou sur LinkedIn.</p>
            <div className="mt-12 flex flex-wrap gap-3">
              <a href={`mailto:${personalData.email}`} className="btn bg-white text-night hover:bg-white/90">
                Écrire un email
              </a>
              <a href={personalData.cvPath} className="btn text-white ring-1 ring-white/30 hover:ring-white/60">
                Télécharger mon CV
              </a>
            </div>
            <dl className="mt-16 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Email', personalData.email, `mailto:${personalData.email}`],
                ['Téléphone', personalData.phone, `tel:${personalData.phone.replace(/\s+/g, '')}`],
                ['LinkedIn', personalData.linkedinDisplay, personalData.linkedin],
                ['GitHub', 'github.com/mouhibfahem', personalData.github],
              ].map(([k, v, href]) => (
                <div key={k}>
                  <dt className="text-sm text-white/50">{k}</dt>
                  <dd className="mt-1">
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="link-light break-all">
                      {v}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="bg-night text-white/50">
        <div className="wrap">
          <p className="border-t border-white/10 py-8 text-sm">
            © {new Date().getFullYear()} Mouhib Fahem, {personalData.location}
          </p>
        </div>
      </footer>
    </>
  );
}
