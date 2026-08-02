import { ImageResponse } from "next/og";
import { benchMarkDataUri, DISPLAY_WEIGHT } from "@/components/brand/benchMarkGeometry";
import { SITE } from "@/data/locations";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Burger Bench — serious burgers, family table. Escondido & Vista.";

const CHAR = "#211a14";
const CREAM = "#f3ebdc";
const BRASS = "#c98a2d";

/**
 * The share card: the mark and the wordmark as one lockup on char, inside the
 * same offset brass keyline the hero uses. Set in the renderer's own face
 * rather than Archivo — a share card is read at thumbnail size, and shipping a
 * variable font to the rasteriser to gain a width axis nobody can see at that
 * size is not a trade worth making.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          backgroundColor: CHAR,
          padding: "0 96px",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 40,
            left: 40,
            right: 40,
            bottom: 40,
            border: `2px solid ${BRASS}`,
            borderRadius: 8,
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={benchMarkDataUri({ stroke: CREAM, size: 168, weight: DISPLAY_WEIGHT })}
            width={168}
            height={168}
            alt=""
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              color: CREAM,
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "0.02em",
              textTransform: "uppercase",
            }}
          >
            <span>Burger</span>
            <span>Bench</span>
          </div>
        </div>

        <div style={{ display: "flex", height: 2, backgroundColor: BRASS, margin: "48px 0 36px" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ color: CREAM, fontSize: 40, fontWeight: 600 }}>{SITE.tagline}</span>
          <span
            style={{
              color: BRASS,
              fontSize: 24,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Escondido &amp; Vista · North County San Diego
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
