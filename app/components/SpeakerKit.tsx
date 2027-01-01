import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { LINKEDIN, dict, homeOf, type Locale } from "@/lib/i18n";

const pdfLabel: Record<Locale, string> = {
  en: "Download the one-page PDF",
  cs: "Stáhnout jednostránkové PDF",
  de: "Einseiter als PDF herunterladen",
};

export function SpeakerKit({ locale }: { locale: Locale }) {
  const t = dict[locale].kit;
  const home = homeOf(locale);
  return (
    <>
      <SiteHeader locale={locale} subpath="speaker-kit/" links={false} />
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-32 sm:pt-40">
        <a href={home} className="text-sm text-muted hover:text-foreground">
          {t.back}
        </a>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {t.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          {t.title}
        </h1>
        <p className="mt-4 max-w-2xl text-muted">{t.intro}</p>

        <div className="mt-12 grid gap-8 md:grid-cols-[220px_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/jaroslav.jpg"
            alt="Jaroslav Brož"
            width={400}
            height={400}
            className="aspect-square w-full max-w-[220px] rounded-2xl object-cover"
          />
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {t.shortBio}
            </h2>
            <p className="glass mt-3 rounded-2xl p-5 leading-relaxed">{t.shortBioText}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href="/jaroslav.jpg" download className="text-accent hover:underline">
                {t.photo}
              </a>
              <span className="text-muted">{t.photoNote}</span>
            </div>
            <a
              href={`/speaker-kit-${locale}.pdf`}
              download
              className="glass mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold hover:border-accent"
            >
              {pdfLabel[locale]}
            </a>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {t.longBio}
          </h2>
          <div className="mt-3 space-y-4 text-muted">
            {t.longBioText.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {t.topicsTitle}
          </h2>
          <ul className="mt-4 space-y-3">
            {t.topics.map((topic, i) => (
              <li key={topic.title} className="glass rounded-2xl p-6">
                <p className="font-mono text-sm text-accent">0{i + 1}</p>
                <h3 className="mt-1 font-semibold leading-snug">{topic.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{topic.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {t.detailsTitle}
          </h2>
          <dl className="mt-4 divide-y divide-border border-y border-border">
            {t.details.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="font-medium">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
          <a
            href={`${home}#speaking`}
            className="mt-5 inline-block text-sm text-accent hover:underline"
          >
            {t.recent}
          </a>
        </section>

        <section className="hero-bg mt-16 rounded-3xl border border-border p-8 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">{t.book}</h2>
          <p className="mt-2 text-muted">{t.bookText}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="mailto:speaking@jaroslavbroz.com"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:opacity-90"
            >
              speaking@jaroslavbroz.com
            </a>
            <a
              href={LINKEDIN}
              className="glass rounded-full px-6 py-3 text-sm font-semibold hover:border-accent"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
