import type { NextConfig } from "next";

// STATIC_EXPORT is set by the GitHub Pages deploy workflow; the API-backed
// mock database is unavailable there and the app falls back to localStorage.
const nextConfig: NextConfig = process.env.STATIC_EXPORT
  ? { output: "export", basePath: process.env.BASE_PATH ?? "" }
  : {};

export default nextConfig;
