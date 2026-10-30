/**
 * Tutti i contenuti del sito in un solo posto.
 * La foto va in `public/me.jpg` (o .png/.webp): se manca, la card mostra le iniziali.
 */

export const profile = {
  name: "Filippo Odorico",
  initials: "FO",
  /** YYYY-MM-DD — da qui vengono calcolati età e countdown al compleanno. */
  birthDate: "2008-04-26",
  location: "Italia",
  timeZone: "Europe/Rome",
  email: "filippo.odorico@vdxtechnologies.com",
  site: "https://filippoodorico.com",
  /** Le specializzazioni tra cui sto ancora scegliendo: ruotano nella card. */
  fields: ["aerospaziale", "meccatronico"],
  socials: [
    { id: "github", label: "GitHub", href: "https://github.com/ramtzythemind", handle: "@ramtzythemind" },
    // TODO: sostituisci con il tuo profilo, es. https://www.linkedin.com/in/<username>
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/", handle: "" },
    // TODO: sostituisci con il tuo profilo, es. https://x.com/<username>
    { id: "x", label: "X", href: "https://x.com/", handle: "" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/filippo_odorico", handle: "@filippo_odorico" },
  ],
} as const;

export type SocialId = (typeof profile.socials)[number]["id"];
