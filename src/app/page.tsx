import {
  personalData,
  projectsData,
  experienceData,
  educationData,
  skillCategories,
  certificationsData,
  languagesData,
} from '@/data/portfolioData';

const project = (id: string) => projectsData.find((p) => p.id === id)!;
const experience = (id: string) => experienceData.find((e) => e.id === id)!;

const featured = [
  {
    ...project('enigov'),
    image: '/projects/enigov.jpg',
    role: "Porteur du projet, conception et développement",
    text: "J'ai lancé EniGov pendant mon mandat de délégué général. Avant, une réclamation passait par des messages éparpillés et il était impossible de savoir où elle en était. Sur EniGov, l'étudiant dépose sa demande, l'administration la traite, et chacun suit son avancement. La plateforme est en production sur son propre domaine.",
  },
  {
    ...project('scoutini'),
    image: '/projects/scoutini.jpg',
    role: 'Fondateur, développement full-stack',
    text: "Scoutini réunit mes deux passions, le logiciel et le football. Un jeune joueur y crée son CV football avec ses vidéos, et les recruteurs, académies et clubs tunisiens peuvent le trouver et lui proposer un essai.",
  },
];

const secondary = [
  {
    ...project('soc-lab'),
    text: "En équipe de 4 : une chaîne complète de détection d'intrusions sur 6 machines virtuelles réparties dans 2 réseaux isolés. Suricata et Zeek côté réseau, Wazuh côté hôte, corrélation dans Splunk et tableaux de bord Grafana. Les attaques simulées depuis Kali sont rattachées à MITRE ATT&CK.",
  },
  {
    ...project('smart-healthcare'),
    image: '/projects/smart-healthcare.jpg',
    text: "Une plateforme e-santé qui fait cohabiter SOAP, REST, GraphQL et gRPC dans une même architecture orientée services, avec 25 tests d'intégration, Docker et un déploiement sur Render.",
  },
];

const others = [
  { title: 'BengoDelivery', text: 'application Android de suivi des livraisons, API Spring Boot 3 sécurisée par JWT, base Oracle, notifications Firebase.' },
  { title: 'Mini ERP en Java', text: 'gestion des clients, commandes, articles et factures, en programmation orientée objet.' },
  { title: 'Modélisation UML', text: "cas d'utilisation, diagrammes de classes et de séquence d'un système complet." },
];

const delegate = experience('delegue-general');
const mainCerts = certificationsData.filter((c) => c.featured);
const otherCerts = certificationsData.filter((c) => !c.featured);

const linkClass =
  'text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy';

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-14 sm:py-20">
      <h2 className="border-b-2 border-ink pb-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Screenshot({ src, alt, href }: { src: string; alt: string; href?: string }) {
  const img = (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      width={1440}
      height={900}
      className="block w-full rounded-md border border-line"
    />
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block">
      {img}
    </a>
  ) : (
    img
  );
}

function Tags({ tags }: { tags: string[] }) {
  return <p className="mt-3 text-sm text-muted">{tags.join(', ')}</p>;
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-white/95 backdrop-blur-sm">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <a href="#" className="font-semibold text-ink">
            Mouhib Fahem
          </a>
          <div className="flex items-center gap-5 text-sm text-muted sm:gap-7">
            <a href="#projets" className="hover:text-ink">Projets</a>
            <a href="#delegue" className="hidden hover:text-ink sm:inline">Délégué</a>
            <a href="#parcours" className="hidden hover:text-ink sm:inline">Parcours</a>
            <a href="#contact" className="hover:text-ink">Contact</a>
            <a href={personalData.cvPath} className="font-medium text-navy hover:underline">
              CV
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-5">
        {/* Présentation */}
        <section className="grid gap-10 py-16 sm:grid-cols-[1fr_15rem] sm:items-center sm:py-24">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-semibold tracking-tighter text-ink sm:text-7xl">Mouhib Fahem</h1>
            <p className="mt-3 text-lg text-muted">
              Élève ingénieur en génie informatique à l&apos;ENICarthage, promotion 2027
            </p>
            <p className="mt-8 text-lg leading-relaxed text-ink">
              Je suis originaire de Ben Guerdane et je termine mon cycle d&apos;ingénieur à Tunis. Je
              développe des applications web complètes, de la base de données à l&apos;interface, et
              je suis le délégué général des étudiants de mon école. J&apos;ai lancé EniGov, la
              plateforme de réclamations de l&apos;ENICarthage, et fondé Scoutini, une plateforme de
              détection de jeunes footballeurs.
            </p>
            <p className="mt-6 text-base text-ink">
              Je cherche un stage de fin d&apos;études de 4 mois minimum, en présentiel, à partir de
              février 2027.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={personalData.cvPath}
                className="rounded-md bg-navy px-5 py-2.5 font-medium text-white hover:bg-navy-dark"
              >
                Télécharger mon CV
              </a>
              <a
                href={`mailto:${personalData.email}`}
                className="rounded-md border border-line px-5 py-2.5 font-medium text-ink hover:border-ink/40"
              >
                M&apos;écrire
              </a>
              <span className="ml-1 flex gap-4 text-sm">
                <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  LinkedIn
                </a>
                <a href={personalData.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  GitHub
                </a>
              </span>
            </div>
          </div>
          <img
            src="/mouhibfh.jpg"
            alt="Portrait de Mouhib Fahem"
            width={480}
            height={640}
            className="order-first w-36 rounded-md object-cover sm:order-none sm:w-full"
          />
        </section>

        {/* Projets */}
        <Section id="projets" title="Ce que j'ai construit">
          <div className="space-y-16">
            {featured.map((p) => (
              <article key={p.id}>
                <Screenshot src={p.image} alt={`Page d'accueil de ${p.title}`} href={p.liveUrl} />
                <div className="mt-6 max-w-2xl">
                  <h3 className="text-xl font-semibold text-ink">
                    {p.title}
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={`ml-3 text-base font-normal ${linkClass}`}>
                        {p.liveUrl.replace('https://', '')}
                      </a>
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{p.role}</p>
                  <p className="mt-4 leading-relaxed text-ink">{p.text}</p>
                  <Tags tags={p.tags.filter((t) => !t.includes('.') && t !== 'Production')} />
                </div>
              </article>
            ))}

            <div className="grid gap-12 sm:grid-cols-2">
              {secondary.map((p) => (
                <article key={p.id}>
                  {'image' in p && p.image && <Screenshot src={p.image} alt={`Écran de ${p.title}`} href={p.liveUrl} />}
                  <h3 className={`text-lg font-semibold text-ink ${'image' in p && p.image ? 'mt-5' : ''}`}>{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink">{p.text}</p>
                  <Tags tags={p.tags} />
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={`mt-3 inline-block text-sm ${linkClass}`}>
                      Voir la démo
                    </a>
                  )}
                </article>
              ))}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-ink">Autres projets</h3>
              <ul className="mt-4 max-w-2xl space-y-2 text-ink">
                {others.map((o) => (
                  <li key={o.title}>
                    <span className="font-medium">{o.title}</span> : {o.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Délégué */}
        <Section id="delegue" title="Délégué général des étudiants">
          <div className="max-w-2xl space-y-4 leading-relaxed text-ink">
            <p>
              Depuis 2024, je suis le délégué général des étudiants de l&apos;ENICarthage. Je représente
              les quelque 800 élèves ingénieurs de l&apos;école auprès de l&apos;administration et de la
              direction, et je siège au Conseil Scientifique.
            </p>
            <p>
              Avec la déléguée générale adjointe, je coordonne les délégués de classe de toutes les
              filières : remonter les problèmes, les porter devant la direction et suivre leur
              résolution. C&apos;est de ce travail qu&apos;est né EniGov.
            </p>
            <p>
              L&apos;école m&apos;a remis une attestation officielle de remerciements pour cet
              engagement.{' '}
              {delegate.docUrl && (
                <a href={delegate.docUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Voir l&apos;attestation
                </a>
              )}
            </p>
            <p>
              De 2024 à 2026, j&apos;ai aussi été secrétaire général du Microsoft Tech Club ENICarthage,
              où j&apos;organisais des événements, des hackathons et des formations.
            </p>
          </div>
        </Section>

        {/* Parcours */}
        <Section id="parcours" title="Parcours">
          <div className="grid gap-12 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold text-ink">Formation</h3>
              <ol className="mt-5 space-y-6">
                {educationData.map((e) => (
                  <li key={e.id}>
                    <p className="text-sm text-muted">{e.period}</p>
                    <p className="mt-1 font-medium text-ink">{e.degree}</p>
                    <p className="text-ink">{e.institution}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="font-semibold text-ink">Expérience</h3>
              <ol className="mt-5 space-y-6">
                {experienceData
                  .filter((e) => e.type === 'Stage')
                  .map((e) => (
                    <li key={e.id}>
                      <p className="text-sm text-muted">{e.period}</p>
                      <p className="mt-1 font-medium text-ink">
                        {e.role}, {e.organization}
                      </p>
                      <p className="text-ink">{e.bullets[0]}</p>
                    </li>
                  ))}
              </ol>
            </div>
          </div>
        </Section>

        {/* Compétences */}
        <Section id="competences" title="Compétences">
          <dl className="grid max-w-3xl gap-x-10 gap-y-5 sm:grid-cols-[12rem_1fr]">
            {skillCategories.map((s) => (
              <div key={s.category} className="contents">
                <dt className="font-medium text-ink">{s.category}</dt>
                <dd className="text-ink">{s.skills.map((k) => k.name).join(', ')}</dd>
              </div>
            ))}
            <dt className="font-medium text-ink">Langues</dt>
            <dd className="text-ink">
              {languagesData.map((l) => `${l.name} (${l.level.split(' (')[0].replace('Niveau ', '')})`).join(', ')}
            </dd>
          </dl>
        </Section>

        {/* Certifications */}
        <Section id="certifications" title="Certifications">
          <ul className="grid gap-8 sm:grid-cols-3">
            {mainCerts.map((c) => (
              <li key={c.id} className="flex gap-4">
                {c.image && <img src={c.image} alt="" width={56} height={56} className="h-14 w-14 shrink-0 object-contain" />}
                <div>
                  <p className="font-medium text-ink">{c.title}</p>
                  <p className="text-sm text-muted">
                    {c.issuer}, {c.date.toLowerCase()}
                  </p>
                  {c.verifyUrl && (
                    <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className={`mt-1 inline-block text-sm ${linkClass}`}>
                      Vérifier
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-ink">
            Également : {otherCerts.map((c) => c.title).join(', ')}.{' '}
            <a href={personalData.credly} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Tous mes badges sur Credly
            </a>
          </p>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Contact">
          <p className="max-w-2xl text-lg text-ink">
            Pour un stage, un projet ou une question, écrivez-moi. Je réponds rapidement.
          </p>
          <dl className="mt-8 grid max-w-2xl gap-y-3 sm:grid-cols-[8rem_1fr]">
            <dt className="text-muted">Email</dt>
            <dd>
              <a href={`mailto:${personalData.email}`} className={linkClass}>{personalData.email}</a>
            </dd>
            <dt className="text-muted">Téléphone</dt>
            <dd>
              <a href={`tel:${personalData.phone.replace(/\s+/g, '')}`} className={linkClass}>{personalData.phone}</a>
            </dd>
            <dt className="text-muted">LinkedIn</dt>
            <dd>
              <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>{personalData.linkedinDisplay}</a>
            </dd>
            <dt className="text-muted">GitHub</dt>
            <dd>
              <a href={personalData.github} target="_blank" rel="noopener noreferrer" className={linkClass}>github.com/mouhibfahem</a>
            </dd>
            <dt className="text-muted">CV</dt>
            <dd>
              <a href={personalData.cvPath} className={linkClass}>CV_Mouhib_Fahem.pdf</a>
            </dd>
          </dl>
        </Section>
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted">
          © {new Date().getFullYear()} Mouhib Fahem, {personalData.location}
        </p>
      </footer>
    </>
  );
}
