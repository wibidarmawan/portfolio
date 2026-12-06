import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { person } from "@/lib/resume";

export const alt = `${person.name}, ${person.role} in ${person.location}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: `${person.role} · ${person.location}`,
    title: person.name,
    subtitle: "I build and ship iOS apps end to end, and I've shipped on Android and the web too.",
  });
}
