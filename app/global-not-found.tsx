import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | Jaroslav Brož",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">404</p>
        <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
        <p className="text-muted">The page you are looking for does not exist.</p>
        <a
          href="/"
          className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:opacity-90"
        >
          Back to home
        </a>
      </body>
    </html>
  );
}
