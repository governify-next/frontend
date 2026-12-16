import type { NextConfig } from "next";
import { withCn } from "cn/next";

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: ["*.trycloudflare.com"],
  experimental: {
    transitionIndicator: true,
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/organizations",
        permanent: false,
      },
    ];
  },
};

export default withCn(nextConfig, {
  content: ["{app,components,hooks,lib}/**/*.{ts,tsx}"],
  out: "lib/utils/cn-tables.ts",
});
