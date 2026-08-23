import type { NextConfig } from "next";

const isGhPages = process.env.GH_PAGES === "true";
const repoName = "portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGhPages ? `/${repoName}` : "",
  assetPrefix: isGhPages ? `/${repoName}/` : "",
  agentRules: false,
};

export default nextConfig;
