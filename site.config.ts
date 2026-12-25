// Everything the shared theme (liliumapps/lilium-web) needs to know about this
// site. The palette, light and dark, comes from `brand.seed`.
import { defineSite } from "@liliumapps/web/config"
import { facts, faq, features, more } from "./src/data/content"

export default defineSite({
  name: "Lumen",
  tagline: "File manager",
  description: "A private, fast file manager for Android. No account, no tracking.",
  url: "https://lumen.liliumapps.com",
  utmSource: "lumen_site",
  brand: { seed: "#4b54c6" },
  googlePlay: "https://play.google.com/store/apps/details?id=com.liliumapps.lumenfiles",
  groups: {
    tips: { title: "Tips & tricks", intro: "Small ways to get more out of Lumen: finding files, freeing up space, and sharing without a cable." },
    news: { title: "News", intro: "Announcements and longer reads about Lumen." },
    releases: { title: "Release notes", intro: "What changed in each version of Lumen, as it appears in the app's What's new." },
  },
  screens: {
    share: "Lumen's Share tab showing phone-to-phone Wi-Fi sharing and the Access via browser switch",
    preview: "Lumen's built-in viewer displaying a PDF trail guide",
    search: "Lumen's Search screen filtering PDF files across storage, with a button to pin the search",
    analyze: "Lumen's Analyze screen breaking down storage by category, cleanup suggestions marked for review, and largest folders",
  },
  llms: {
    about: "is a file manager for Android by Lilium Apps.",
    facts,
    features: [...features.map(f => [f.title, f.body] as [string, string]), ...more],
    faq,
  },
  app: { storeName: "Lumen - File manager", category: "UtilitiesApplication", free: true },
})
