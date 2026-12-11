import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  /* config options here */
};

// En `npm run dev` expone los bindings de wrangler.toml (como env.R2) a getCloudflareContext.
// En desarrollo el bucket es una simulación local: las imágenes subidas no llegan al bucket real.
initOpenNextCloudflareForDev();

export default nextConfig;
