import { ImageResponse } from "next/og";
import { benchLogoDataUri } from "@/components/brand/BenchLogo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Home-screen icon: the emblem on a butcher plate. iOS rounds the corners
 * itself, so the plate's own radius only has to survive being clipped.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={benchLogoDataUri({
            variant: "emblem",
            fill: "#211a14",
            plate: "#efe7d8",
            width: size.width,
            height: size.height,
          })}
          width={size.width}
          height={size.height}
          alt=""
        />
      </div>
    ),
    { ...size },
  );
}
