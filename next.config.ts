import type { NextConfig } from "next";

// STATIC_EXPORT=1 produit un site statique (dossier out/) pour une démo sans serveur.
const isStatic = process.env.STATIC_EXPORT === "1";

const config: NextConfig = {
  reactStrictMode: true,
  // Les routes d'API (créateur IA) sont nommées route.api.ts : elles sont ignorées dans
  // l'export statique, où le créateur utilise alors le générateur intégré.
  pageExtensions: isStatic ? ["tsx", "ts"] : ["tsx", "ts", "api.ts"],
  ...(isStatic ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default config;
