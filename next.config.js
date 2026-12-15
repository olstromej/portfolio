const githubPages = process.env.GITHUB_PAGES === "true";
const basePath = githubPages ? "/portfolio" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  // Production is Netlify at the site root. The GitHub Pages workflow opts
  // into a static export under /portfolio and does not run on Netlify.
  ...(githubPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
      }
    : {}),
};

module.exports = nextConfig;
