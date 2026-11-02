import type { NextConfig } from "next";

// STATIC_EXPORT=1 produit un site statique (dossier out/) pour une démo sans serveur.
const isStatic = process.env.STATIC_EXPORT === "1";

const config: NextConfig = {
  reactStrictMode: true,
  ...(isStatic ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default config;
