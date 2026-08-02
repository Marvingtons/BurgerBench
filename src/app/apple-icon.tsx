import { ImageResponse } from "next/og";
import { benchMarkDataUri } from "@/components/brand/benchMarkGeometry";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Home-screen icon: the solid variant — iOS rounds the corners itself, so the
 * plate's own radius only has to survive being clipped.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={benchMarkDataUri({ variant: "solid", size: size.width })}
          width={size.width}
          height={size.height}
          alt=""
        />
      </div>
    ),
    { ...size },
  );
}
