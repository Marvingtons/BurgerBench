import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * `next build` and `next dev` both write to .next, so building while the dev
   * server is up corrupts its chunks ("Cannot find module './611.js'"). Set
   * NEXT_DIST_DIR locally to give the production build its own directory.
   * Unset in CI and on Cloudflare, so deploys keep the default.
   */
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
