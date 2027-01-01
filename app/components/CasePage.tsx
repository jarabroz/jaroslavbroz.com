import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { cases, caseUi } from "@/lib/cases";
import { homeOf, pathOf, type Locale } from "@/lib/i18n";

export function CasePage({ locale, slug }: { locale: Locale; slug: string }) {
  const ui = caseUi[locale];
  const list = cases[locale];
  const c = list.find((x) => x.slug === slug);
  if (!c) return null;
  const others = list.filter((x) => x.slug !== slug);
  return (
    <>
      <SiteHeader locale={locale} subpath={`work/${slug}/`} links={false} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-24 pt-32 sm:pt-40">
        <a href={homeOf(locale)} className="text-sm text-muted hover:text-foreground">
          {ui.back}
        </a>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {ui.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          {c.name}
        </h1>
        <p className="mt-3 text-xl text-muted">{c.tagline}</p>

        <section className="mt-12">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {ui.whatLabel}
          </h2>
          <p className="mt-3 text-lg leading-relaxed">{c.what}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {ui.howLabel}
          </h2>
          <ul className="mt-4 space-y-3">
            {c.points.map((p) => {
              const i = p.indexOf(". ");
              return (
                <li key={p.slice(0, 30)} className="glass rounded-2xl p-5 leading-relaxed">
                  <strong className="font-semibold">{p.slice(0, i + 1)}</strong>
                  <span className="text-muted"> {p.slice(i + 2)}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {ui.roleLabel}
            </h2>
            <p className="mt-3 text-muted">{c.role}</p>
          </div>
          {c.recognition && (
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                {ui.recognitionLabel}
              </h2>
              <p className="mt-3 text-muted">★ {c.recognition}</p>
            </div>
          )}
        </section>

        <section className="mt-12">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {ui.linksLabel}
          </h2>
          <ul className="mt-3 space-y-2">
            {c.links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-accent hover:underline">
                  {label} →
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 border-t border-border pt-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {ui.moreLabel}
          </h2>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {others.map((o) => (
              <a
                key={o.slug}
                href={pathOf(locale, `work/${o.slug}/`)}
                className="text-accent hover:underline"
              >
                {o.name} →
              </a>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
