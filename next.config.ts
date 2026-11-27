import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/services/crm-business-software",
        destination: "/services/crm-erp-business-software",
        permanent: true,
      },
      {
        source: "/services/digital-marketing",
        destination: "/services/digital-marketing-support",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
