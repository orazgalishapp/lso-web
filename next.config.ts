import type { NextConfig } from "next";

/** Our backend (~/lso-api). The browser talks to it through this site's own address, so the session cookie just works. */
const API_URL = process.env.LSO_API_URL ?? "http://localhost:3001";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/api/v1/:path*", destination: `${API_URL}/v1/:path*` }];
  },
  // Self-contained server bundle for the Docker image (deploy/ — PS Cloud).
  output: "standalone",
  cacheComponents: true,
  experimental: {
    // The server has 2 CPUs, so Next would build with one worker and send all ~900 pre-rendered pages
    // back in one message — too big for Node ("Invalid string length"). Four workers split it into quarters.
    cpus: 4,
  },
  partialPrefetching: true,
  turbopack: {
    // This project lives in ~/lso-web; ignore stray lockfiles in the home folder.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
