import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Dev only: lets a phone on the same Wi-Fi load the page from this Mac */
  allowedDevOrigins: ["192.168.0.247"],
  images: {
    qualities: [75, 90],
  },
};

export default nextConfig;
