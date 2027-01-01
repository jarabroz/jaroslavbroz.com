import type { Metadata } from "next";
import { SpeakerKit } from "@/app/components/SpeakerKit";
import { dict, subpageMetadata } from "@/lib/i18n";

const kit = dict["en"].kit;

export const metadata: Metadata = subpageMetadata(
  "en",
  "speaker-kit/",
  kit.metaTitle,
  kit.metaDescription,
);

export default function Page() {
  return <SpeakerKit locale="en" />;
}
