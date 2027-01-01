import type { Metadata } from "next";
import { SpeakerKit } from "@/app/components/SpeakerKit";
import { dict, subpageMetadata } from "@/lib/i18n";

const kit = dict["de"].kit;

export const metadata: Metadata = subpageMetadata(
  "de",
  "speaker-kit/",
  kit.metaTitle,
  kit.metaDescription,
);

export default function Page() {
  return <SpeakerKit locale="de" />;
}
