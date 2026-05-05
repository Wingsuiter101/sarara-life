import type { NextConfig } from "next";

/** Project subpath when deploying to GitHub Project Pages (`/sarara-life`). Omit for normal builds. */
const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "").trim();
const isGithubPagesExport = basePath.length > 0;

const nextConfig: NextConfig = {
  ...(isGithubPagesExport
    ? {
        output: "export" as const,
        /** GitHub Pages folder URLs; avoids /page vs /page/ asset and route issues */
        trailingSlash: true,
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(basePath ? { basePath, assetPrefix: `${basePath}/` } : {}),
};

export default nextConfig;
