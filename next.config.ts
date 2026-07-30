import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keeps the dev route indicator out of exported PNG/PDF screenshots.
  devIndicators: false,
};

export default nextConfig;
