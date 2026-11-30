import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/projetos", destination: "/#projetos", permanent: true }];
  },
};

export default nextConfig;
