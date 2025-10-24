import type { NextConfig } from "next";

function computeBasePath(): string {
  const fromEnv = process.env.BASE_PATH;
  if (typeof fromEnv === "string") {
    if (fromEnv === "/") return "";
    return fromEnv.replace(/\/$/, "");
  }
  const repoFull = process.env.GITHUB_REPOSITORY ?? ""; // e.g. owner/repo
  const [ownerCandidate, repoCandidate] = repoFull.split("/");
  const owner = (process.env.GITHUB_REPOSITORY_OWNER ?? ownerCandidate ?? "").toLowerCase();
  const repo = (repoCandidate ?? "").toLowerCase();
  if (!repo) return "";
  const isUserSite = repo === `${owner}.github.io`;
  return isUserSite ? "" : `/${repoCandidate}`;
}

const basePath = computeBasePath();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
  output: "export",
  trailingSlash: true,
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

export default nextConfig;


