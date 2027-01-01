import type { Metadata, Viewport } from "next";
import { RootShell } from "@/app/components/RootShell";
import { baseMetadata } from "@/lib/i18n";

export const viewport: Viewport = { themeColor: "#060b17" };

export const metadata: Metadata = baseMetadata("cs");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="cs">{children}</RootShell>;
}
