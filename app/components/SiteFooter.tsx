import { dict, homeOf, type Locale } from "@/lib/i18n";

export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const t = dict[locale];
  return (
    <footer className="border-t border-border py-8 text-center text-sm text-muted">
      © {new Date().getFullYear()} Jaroslav Brož. {t.footer}
      <span className="mx-2">·</span>
      <a href={`${homeOf(locale)}speaker-kit/`} className="hover:text-foreground">
        {t.kit.eyebrow}
      </a>
      <p className="mt-2 text-xs">{t.privacy}</p>
    </footer>
  );
}
