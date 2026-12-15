const onNetlify = process.env.NETLIFY === "true" && process.env.GITHUB_PAGES !== "true";
const basePath = onNetlify ? "" : "/portfolio";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  // GitHub Pages serves this repo at /portfolio. Netlify previews are served
  // from the site root, so they use a normal Next.js build without that prefix.
  ...(onNetlify
    ? {}
    : {
        output: "export",
        basePath,
        trailingSlash: true,
      }),
};

module.exports = nextConfig;
