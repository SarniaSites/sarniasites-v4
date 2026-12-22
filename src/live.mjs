// Copies the finished pages into the live app: node src/live.mjs <path to sarniasites/public>
// Same pages as the GitHub preview, except that Google may list them and the addresses are sarniasites.com.
import fs from "node:fs"; import path from "node:path"; import { PAGES } from "./pages.mjs";
const out = process.argv[2]; if (!out || !fs.existsSync(out)) throw new Error("Say where the live app's public folder is");
const FROM = "https://sarniasites.github.io/sarniasites-v4/", TO = "https://sarniasites.com/";
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const org = { "@context": "https://schema.org", "@graph": [
  { "@type": ["Organization", "ProfessionalService"], "@id": TO + "#organization", name: "Sarnia Sites", alternateName: ["SarniaSites", "sarniasites.com"], url: TO, logo: { "@type": "ImageObject", url: TO + "logo.png", width: 996, height: 996 }, image: TO + "assets/og.jpg", description: PAGES[0].desc, foundingDate: "2025", email: "hello@sarnia.site", telephone: "+447781326938", priceRange: "££", currenciesAccepted: "GBP", address: { "@type": "PostalAddress", addressLocality: "St Peter Port", addressRegion: "Guernsey", postalCode: "GY1", addressCountry: "GG" }, geo: { "@type": "GeoCoordinates", latitude: 49.4555, longitude: -2.5368 }, areaServed: ["Guernsey", "Jersey", "Channel Islands"].map((name) => ({ "@type": "Place", name })), openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: "09:00", closes: "19:00" }], sameAs: ["https://instagram.com/sarniasites", "https://www.facebook.com/profile.php?id=61596232154094"] },
  { "@type": "WebSite", "@id": TO + "#website", url: TO, name: "Sarnia Sites", alternateName: ["SarniaSites", "sarniasites.com"], inLanguage: "en-GB", publisher: { "@id": TO + "#organization" } } ] };
fs.rmSync(path.join(out, "assets"), { recursive: true, force: true }); fs.cpSync("assets", path.join(out, "assets"), { recursive: true });
for (const { slug } of PAGES) {
  if (slug === "404") continue; // the app has its own page for links that don't exist
  const f = path.join(slug, "index.html"); let h = fs.readFileSync(f, "utf8");
  h = h.replace('<meta name="robots" content="noindex,nofollow">', `<link rel="canonical" href="${TO}${slug ? slug + "/" : ""}">${slug ? "" : `<script type="application/ld+json">${JSON.stringify(org)}</script>`}`).replaceAll(FROM, TO);
  if (/noindex|sarniasites-v4/.test(h)) throw new Error("Preview address left in " + f);
  fs.mkdirSync(path.join(out, slug), { recursive: true }); fs.writeFileSync(path.join(out, f), h); console.log(f);
}
