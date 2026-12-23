import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: __dirname,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/program",
        destination: "/courses",
        permanent: true,
      },
      {
        source: "/program/:slug",
        destination: "/courses",
        permanent: true,
      },
      {
        source: "/pricing",
        destination: "/courses#pathway",
        permanent: true,
      },
      {
        source: "/mentor",
        destination: "/about#founders",
        permanent: true,
      },
      {
        source: "/mentor/:slug",
        destination: "/about#founders",
        permanent: true,
      },
      {
        source: "/legal-pages/terms-conditions",
        destination: "/terms",
        permanent: true,
      },
      {
        source: "/legal-pages/privacy-policy",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/legal-pages/refund-policy",
        destination: "/refund",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
