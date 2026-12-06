import { ImageResponse } from "next/og";
import { person } from "@/lib/resume";

// Share-preview images (Open Graph / X cards) for the site and for each write-up.
// next/og draws with its bundled Geist Regular, so hierarchy comes from size and color.

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const INK = "#f6eee6";
const MUTED = "#b5a191";
const DIM = "#4a3627";
const IOS = "#0a84ff";
const BRAND = "#9d4edd";
const PLATFORMS = [
  { label: "iOS", color: IOS },
  { label: "Android", color: "#3ddc84" },
  { label: "Web", color: "#f5a524" },
];

export function renderOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  const long = title.length > 48;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#120a06",
          backgroundImage:
            "radial-gradient(circle at 92% 0%, rgba(255,109,0,0.26), transparent 38%), radial-gradient(circle at 80% 0%, rgba(123,44,191,0.36), transparent 60%)",
          color: INK,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: MUTED }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: BRAND }} />
          {eyebrow}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: long ? 64 : 84,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div style={{ fontSize: 30, lineHeight: 1.35, color: MUTED, maxWidth: 940 }}>{subtitle}</div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `1px solid ${DIM}`,
            paddingTop: 28,
            fontSize: 26,
          }}
        >
          <div style={{ display: "flex", color: INK }}>{person.name}</div>
          <div style={{ display: "flex", gap: 28, color: MUTED }}>
            {PLATFORMS.map((p) => (
              <div key={p.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 12, height: 12, borderRadius: 999, background: p.color }} />
                {p.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
