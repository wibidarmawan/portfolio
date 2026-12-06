import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { person } from "@/lib/resume";

export const alt = `${person.name}, ${person.role} in ${person.location}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: `${person.role} · ${person.location}`,
    title: person.name,
    subtitle: "I build and ship software end to end, on iOS, Android, the web and whatever stack comes next.",
  });
}
