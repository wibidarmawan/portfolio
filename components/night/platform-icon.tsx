import type { ComponentType, SVGProps } from "react";
import { Globe } from "lucide-react";
import { cn } from "cn";
import { AndroidIcon, AppleIcon } from "@/components/night/brand-icons";
import type { Platform } from "@/lib/resume";

const ICON: Record<Platform, ComponentType<SVGProps<SVGSVGElement>>> = {
  iOS: AppleIcon,
  Android: AndroidIcon,
  Web: Globe,
};
const TINT: Record<Platform, string> = { iOS: "text-ios", Android: "text-android", Web: "text-web" };

// The platform's logo in its colour, beside the platform's name. Decorative: the name is
// always written next to it.
export function PlatformIcon({ platform, className }: { platform: Platform; className?: string }) {
  const Icon = ICON[platform];
  return <Icon aria-hidden className={cn("size-3.5 shrink-0", TINT[platform], className)} />;
}
