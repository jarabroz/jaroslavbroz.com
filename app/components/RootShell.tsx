import { Manrope, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import type { Locale } from "@/lib/i18n";

const sans = Manrope({
  variable: "--font-sans-face",
  subsets: ["latin", "latin-ext"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin", "latin-ext"],
});

export function RootShell({
  lang,
  children,
}: {
  lang: Locale;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={lang}
      className={`${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        {/* Cloudflare Web Analytics: cookieless, no cross-site tracking */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "4ddb858fbd59431282784a16b78ab430"}'
        />
      </body>
    </html>
  );
}
