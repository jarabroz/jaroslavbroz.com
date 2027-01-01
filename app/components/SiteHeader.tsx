import { dict, homeOf, locales, pathOf, type Locale } from "@/lib/i18n";

export function SiteHeader({
  locale = "en",
  subpath = "",
  links = true,
}: {
  locale?: Locale;
  /** Page path below the locale home, e.g. "speaker-kit/". Empty means the home page. */
  subpath?: string;
  /** Show the section links (home only). */
  links?: boolean;
}) {
  const t = dict[locale];
  const home = homeOf(locale);
  return (
    <header className="fixed inset-x-0 top-0 z-20 px-4 pt-4">
      <div className="glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-5 py-3">
        <a href={home} className="flex items-center gap-3 text-sm font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-background">
            JB
          </span>
          <span className="hidden sm:inline">Jaroslav Brož</span>
        </a>
        {links && (
          <nav className="hidden gap-4 text-sm text-muted xl:flex">
            {t.nav.map(([label, hash]) => (
              <a
                key={hash}
                href={`${home}${hash}`}
                className="hover:text-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
        <div className="flex items-center gap-3">
          <nav aria-label="Language" className="flex gap-1 font-mono text-[11px] uppercase">
            {locales.map((l) => (
              <a
                key={l}
                href={pathOf(l, subpath)}
                hrefLang={l}
                lang={l}
                aria-current={l === locale ? "true" : undefined}
                className={
                  l === locale
                    ? "rounded-md bg-accent/20 px-2 py-1 text-accent"
                    : "rounded-md px-2 py-1 text-muted hover:text-foreground"
                }
              >
                {l}
              </a>
            ))}
          </nav>
          <a
            href={`${home}#contact`}
            className="rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background hover:opacity-90"
          >
            {t.letsTalk}
          </a>
        </div>
      </div>
    </header>
  );
}
