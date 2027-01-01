import { talksByYear } from "../talks";
import { cases, caseUi } from "@/lib/cases";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { formatDate, getPosts, postHref } from "@/lib/insights";
import {
  GITHUB,
  LINKEDIN,
  LINKTREE,
  NEWSLETTER,
  SITE,
  dict,
  formatTalkDate,
  homeOf,
  localizePlace,
  pathOf,
  type Locale,
} from "@/lib/i18n";

const allTalks = talksByYear.flatMap((y) => y.talks);
const recordings = allTalks.flatMap((tk) => {
  const yt = tk.links?.find((l) => l.href.includes("youtube.com/watch?v="));
  const id = yt?.href.split("v=")[1];
  return id ? [{ tk, id }] : [];
});
const podcast = allTalks.find(
  (tk) => tk.kind === "Podcast" && tk.href.includes("spotify.com"),
);

const stackGroups = [
  {
    key: "ai",
    style: "bg-indigo-400/20 text-indigo-300",
    items: [
      ["CALC", "Dlubal CALC"],
      ["Mia", "Mia"],
      ["Cl", "Claude"],
      ["CC", "Claude Code"],
      ["MCP", "Model Context Protocol"],
      ["LLM", "LLMs and RAG"],
      ["N4", "Neo4j"],
      ["Qd", "Qdrant"],
      ["pgv", "pgvector"],
      ["Em", "OpenAI Embeddings"],
      ["Wh", "Whisper"],
    ],
  },
  {
    key: "structural",
    style: "bg-cyan-400/15 text-cyan-300",
    items: [
      ["R6", "RFEM 6"],
      ["R9", "RSTAB 9"],
      ["RW", "RWIND 3"],
      ["Gh", "Grasshopper"],
    ],
  },
  {
    key: "code",
    style: "bg-emerald-400/15 text-emerald-300",
    items: [
      ["Py", "Python"],
      ["C#", "C#"],
      ["TS", "TypeScript"],
      ["JS", "JavaScript"],
      ["Nx", "Next.js"],
      ["Re", "React"],
      ["Tw", "Tailwind CSS"],
      ["3D", "Three.js"],
    ],
  },
  {
    key: "apis",
    style: "bg-violet-400/15 text-violet-300",
    items: [
      ["REST", "REST API"],
      ["gRPC", "gRPC"],
      ["GQL", "GraphQL"],
    ],
  },
  {
    key: "ops",
    style: "bg-amber-400/15 text-amber-300",
    items: [
      ["CF", "Cloudflare"],
      ["GH", "GitHub"],
      ["GL", "GitLab"],
      ["CI", "CI/CD"],
      ["Gf", "Grafana"],
      ["Pm", "Prometheus"],
      ["UK", "Uptime Kuma"],
      ["Sc", "Scrum"],
    ],
  },
] as const;

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </p>
        <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-2xl text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function personJsonLd(locale: Locale) {
  const t = dict[locale];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jaroslav Brož",
    alternateName: "Jaroslav Broz",
    url: SITE,
    image: `${SITE}/jaroslav.jpg`,
    jobTitle: "Head of Technology",
    description: t.meta.description,
    knowsLanguage: ["en", "cs", "de"],
    worksFor: {
      "@type": "Organization",
      name: "Dlubal Software",
      url: "https://www.dlubal.com",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Czech Technical University in Prague",
    },
    award: [
      "Innovation of the Year 2024, Construction Computing Awards (Dlubal Software, Mia)",
      "Runner-up, AI Implementation of the Year 2026, Construction Computing Awards (Dlubal Software, Dlubal CALC)",
    ],
    knowsAbout: [
      "Structural engineering",
      "Artificial intelligence",
      "RFEM 6",
      "API integration",
      "Model Context Protocol",
      "BIM",
    ],
    email: "mailto:hello@jaroslavbroz.com",
    sameAs: [LINKEDIN, GITHUB, LINKTREE, NEWSLETTER],
  };
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = dict[locale];
  const home = homeOf(locale);
  const latest = getPosts().slice(0, 4);

  const all = talksByYear.flatMap((y) => y.talks);
  const counts = {
    total: all.length,
    conf: all.filter((x) => x.kind === "Conference").length,
    web: all.filter((x) => x.kind === "Webinar").length,
    pod: all.filter((x) => x.kind === "Podcast").length,
  };

  const contactRows = [
    [t.contact.rows.email, "hello@jaroslavbroz.com", "mailto:hello@jaroslavbroz.com"],
    [t.contact.rows.speaking, "speaking@jaroslavbroz.com", "mailto:speaking@jaroslavbroz.com"],
    [t.contact.rows.linkedin, t.contact.rows.linkedinValue, LINKEDIN],
    [t.contact.rows.code, "github.com/jarabroz", GITHUB],
    [t.contact.rows.more, "linktr.ee/jara.broz", LINKTREE],
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)) }}
      />
      <SiteHeader locale={locale} />

      <main id="top">
        <div className="hero-bg relative overflow-hidden">
          {/* Steel frame drawing, decorative */}
          <svg
            className="absolute -right-24 top-10 h-[620px] w-[620px] text-accent opacity-[0.16] sm:right-0"
            viewBox="0 0 400 400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden
          >
            <path d="M20 380V80M120 380V40M220 380V40M320 380V80M20 80L120 40L220 40L320 80" />
            {[80, 140, 200, 260, 320].map((y) => (
              <path key={y} d={`M20 ${y}H320`} />
            ))}
            <path d="M20 380L120 320L20 260L120 200L20 140L120 80M320 380L220 320L320 260L220 200L320 140L220 80M120 380L220 320L120 260L220 200L120 140L220 80" />
            <path d="M0 380H360" strokeWidth="2" />
          </svg>

          <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-36 sm:pt-44 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-good">
                <span className="h-1.5 w-1.5 rounded-full bg-good" />
                {t.hero.badge}
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
                {t.hero.h1[0]}
                <br />
                {t.hero.h1[1]}
                <br />
                <span className="text-accent">{t.hero.h1[2]}</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg text-muted">{t.hero.text}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:opacity-90"
                >
                  {t.hero.view}
                </a>
                <a
                  href="#contact"
                  className="glass rounded-full px-6 py-3 text-sm font-semibold hover:border-accent"
                >
                  {t.hero.invite}
                </a>
              </div>
            </div>

            <div className="glass w-full max-w-[17rem] rounded-3xl p-4 lg:ml-auto lg:w-80 lg:max-w-none lg:p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/jaroslav.jpg"
                alt="Jaroslav Brož"
                width={400}
                height={400}
                className="aspect-square w-full rounded-2xl object-cover"
              />
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                {t.hero.currently}
              </p>
              <p className="mt-1 font-semibold">{t.hero.role}</p>
              <p className="text-sm text-muted">{t.hero.place}</p>
            </div>
          </div>
        </div>

        <div className="border-y border-border bg-surface/60">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-8 text-center sm:grid-cols-4">
            {t.stats.map(([n, l]) => (
              <div key={n}>
                <dt className="text-3xl font-semibold tracking-tight">{n}</dt>
                <dd className="mt-1 text-xs text-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Section id="about" eyebrow={t.about.eyebrow} title={t.about.title}>
          <div className="grid gap-8 text-muted md:grid-cols-2">
            <div className="space-y-4">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
            <div className="space-y-4">
              <p>{t.about.p3}</p>
              <p className="border-l-2 border-accent pl-4 text-foreground">
                {t.about.quote}
              </p>
            </div>
          </div>
        </Section>

        <Section
          id="work"
          eyebrow={t.work.eyebrow}
          title={t.work.title}
          intro={t.work.intro}
        >
          <div className="grid gap-4 md:grid-cols-3">
            {t.work.items.map((w) => (
              <div
                key={w.title}
                className="glass rounded-2xl p-7 transition-colors hover:border-accent"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-xl text-accent">
                  {w.icon}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="dlubal"
          eyebrow={t.dlubal.eyebrow}
          title={t.dlubal.title}
          intro={t.dlubal.intro}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {t.dlubal.items.map(([title, d, href]) => (
              <div key={title} className="glass rounded-2xl p-6">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{d}</p>
                {href && (
                  <a
                    href={href}
                    className="mt-3 inline-block text-sm text-accent hover:underline"
                  >
                    {href.replace(/^https?:\/\//, "").replace(/\/(en)?$/, "")} →
                  </a>
                )}
              </div>
            ))}
          </div>
          <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {caseUi[locale].homeEyebrow}
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {cases[locale].map((c) => (
              <a
                key={c.slug}
                href={pathOf(locale, `work/${c.slug}/`)}
                className="glass flex flex-col rounded-2xl p-6 transition-colors hover:border-accent"
              >
                <h3 className="font-semibold">{c.name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{c.tagline}</p>
                <span className="mt-4 text-sm text-accent">{caseUi[locale].read}</span>
              </a>
            ))}
          </div>
        </Section>

        <Section
          id="awards"
          eyebrow={t.awards.eyebrow}
          title={t.awards.title}
          intro={t.awards.intro}
        >
          <div className="grid gap-4 md:grid-cols-2">
            {t.awards.items.map((a) => (
              <div
                key={a.year}
                className="glass flex flex-col rounded-2xl p-7 transition-colors hover:border-accent"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-xl text-accent">
                    ★
                  </span>
                  <span className="font-mono text-sm tracking-[0.18em] text-accent">
                    {a.year}
                  </span>
                </div>
                <p className="mt-5 text-2xl font-semibold tracking-tight">{a.rank}</p>
                <p className="mt-1 font-medium">{a.category}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{a.text}</p>
                <a
                  href={a.href}
                  className="mt-5 text-sm text-accent hover:underline"
                >
                  {a.label} →
                </a>
              </div>
            ))}
          </div>
        </Section>

        <Section id="ai" eyebrow={t.ai.eyebrow} title={t.ai.title}>
          <div className="grid gap-4 md:grid-cols-3">
            {t.ai.items.map((a) => (
              <div key={a.label} className="rounded-2xl border border-border bg-surface p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {a.label}
                </p>
                <h3 className="mt-3 text-lg font-semibold leading-snug">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="stack" eyebrow={t.stack.eyebrow} title={t.stack.title}>
          <div className="space-y-8">
            {stackGroups.map((g) => (
              <div
                key={g.key}
                className="grid gap-3 sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <p className="pt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  {t.stack.groups[g.key]}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {g.items.map(([abbr, name]) => (
                    <div
                      key={name}
                      className="glass flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 transition-colors hover:border-accent"
                    >
                      <span
                        className={`flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full px-1.5 font-mono text-[11px] font-bold ${g.style}`}
                      >
                        {abbr}
                      </span>
                      <span className="text-sm font-medium">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="speaking"
          eyebrow={t.speaking.eyebrow}
          title={t.speaking.title}
          intro={t.speaking.intro(counts)}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {t.speaking.topicsLabel}
          </p>
          <ul className="mt-4 space-y-3">
            {t.speaking.topics.map((topic, i) => (
              <li key={topic} className="glass flex gap-5 rounded-2xl p-5">
                <span className="font-mono text-accent">0{i + 1}</span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
          <a
            href={`${home}speaker-kit/`}
            className="mt-5 inline-block text-sm text-accent hover:underline"
          >
            {t.speaking.kit}
          </a>

          <div className="mt-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {caseUi[locale].watch.eyebrow}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              {caseUi[locale].watch.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              {caseUi[locale].watch.intro}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recordings.map(({ tk, id }) => (
                <a
                  key={id}
                  href={`https://www.youtube.com/watch?v=${id}`}
                  className="glass group flex flex-col overflow-hidden rounded-2xl transition-colors hover:border-accent"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/thumbs/${id}.jpg`}
                    alt=""
                    width={640}
                    height={360}
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      {formatTalkDate(tk.date, locale)}
                    </p>
                    <p className="mt-2 text-sm font-medium leading-snug">{tk.title}</p>
                    <p className="mt-auto pt-3 text-sm text-accent group-hover:underline">
                      ▶ {caseUi[locale].watch.watch}
                    </p>
                  </div>
                </a>
              ))}
              {podcast && (
                <a
                  href={podcast.href}
                  className="glass group flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-accent"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      {caseUi[locale].watch.podcast} · {formatTalkDate(podcast.date, locale)}
                    </p>
                    <p className="mt-2 text-sm font-medium leading-snug">{podcast.title}</p>
                    <p className="mt-2 text-sm text-muted">
                      {caseUi[locale].watch.podcastText}
                    </p>
                  </div>
                  <p className="mt-4 text-sm text-accent group-hover:underline">
                    ♪ {caseUi[locale].watch.listen}
                  </p>
                </a>
              )}
            </div>
          </div>

          <div className="mt-14 space-y-12">
            {talksByYear.map(({ year, talks: yearTalks }) => (
              <div key={year}>
                <h3 className="font-mono text-sm tracking-[0.18em] text-accent">
                  {year}
                </h3>
                <ul className="mt-4 divide-y divide-border border-y border-border">
                  {yearTalks.map((tk) => (
                    <li
                      key={`${tk.date}-${tk.event}`}
                      className="grid gap-x-8 gap-y-2 py-5 sm:grid-cols-[8rem_1fr]"
                    >
                      <div>
                        <p className="font-mono text-sm text-muted">
                          {formatTalkDate(tk.date, locale)}
                        </p>
                        <p className="mt-1 inline-block rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                          {t.speaking.kindLabels[tk.kind] ?? tk.kind}
                        </p>
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold leading-snug">{tk.title}</p>
                        <p className="mt-1 text-sm text-muted">
                          <a href={tk.href} className="text-foreground underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent">
                            {tk.event}
                          </a>
                          {tk.place && <span>, {localizePlace(tk.place, locale)}</span>}
                          {tk.with && <span> · {t.speaking.with} {tk.with}</span>}
                        </p>
                        {tk.links && (
                          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                            {tk.links.map((l) => (
                              <a
                                key={l.href}
                                href={l.href}
                                className="text-accent hover:underline"
                              >
                                {t.speaking.labels[l.label] ?? l.label} →
                              </a>
                            ))}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="writing"
          eyebrow={t.writing.eyebrow}
          title={t.writing.title}
          intro={t.writing.intro}
        >
          <div className="glass mb-8 flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm text-muted">{t.writing.subscribeNote}</p>
            <a
              href={NEWSLETTER}
              className="shrink-0 rounded-full bg-foreground px-6 py-3 text-center text-sm font-semibold text-background hover:opacity-90"
            >
              {t.writing.subscribe} →
            </a>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {latest.map((p) => (
              <li key={p.slug}>
                <a
                  href={postHref(p)}
                  className="flex flex-col gap-1 py-4 hover:text-accent sm:flex-row sm:gap-6"
                >
                  <span className="w-28 shrink-0 font-mono text-sm text-muted">
                    {formatDate(p.date)}
                  </span>
                  <span>{p.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="/insights/" className="mt-6 inline-block text-sm text-accent hover:underline">
            {t.writing.all}
          </a>
        </Section>

        <Section id="career" eyebrow={t.career.eyebrow} title={t.career.title}>
          <ol className="space-y-8 border-l border-border pl-6">
            {t.career.items.map((c) => (
              <li key={c.years} className="relative">
                <span className="absolute -left-[29px] top-1.5 h-2 w-2 rounded-full bg-accent" />
                <p className="font-mono text-xs text-muted">{c.years}</p>
                <h3 className="mt-1 font-semibold">
                  {c.role} <span className="font-normal text-muted">· {c.org}</span>
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-muted">{c.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <section id="contact" className="scroll-mt-20 px-6 py-20">
          <div className="hero-bg mx-auto max-w-6xl rounded-3xl border border-border p-8 sm:p-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 max-w-xl text-muted">{t.contact.text}</p>
            <div className="mt-8 grid gap-3 sm:max-w-xl">
              {contactRows.map(([k, v, href]) => (
                <a
                  key={k}
                  href={href}
                  className="glass flex items-center justify-between rounded-xl px-5 py-4 transition-colors hover:border-accent"
                >
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                      {k}
                    </span>
                    <span className="mt-0.5 block font-medium">{v}</span>
                  </span>
                  <span className="text-accent">→</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
