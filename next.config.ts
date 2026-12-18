import type { NextConfig } from "next";

const config: NextConfig = {
  typedRoutes: true,
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/projects.html", destination: "/projects", permanent: true },
      { source: "/resume.html", destination: "/experience", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
    ];
  },
};

export default config;
