import positive from "@/assets/vermaak-logo-positive.png.asset.json";
import reverse from "@/assets/vermaak-logo-reverse.png.asset.json";

// Serve immutable artwork from its public asset host, including on Netlify.
const ASSET_ORIGIN = "https://vermaak-ecosystem.lovable.app";

export const brandLogos = {
  positive: new URL(positive.url, ASSET_ORIGIN).href,
  reverse: new URL(reverse.url, ASSET_ORIGIN).href,
};