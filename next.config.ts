import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle for the Docker image (deploy/ — PS Cloud).
  output: "standalone",
  cacheComponents: true,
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
