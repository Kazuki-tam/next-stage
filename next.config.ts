import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Playwright's baseURL uses 127.0.0.1; allow it to reach dev-only resources such as HMR.
  allowedDevOrigins: ["127.0.0.1"],
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
