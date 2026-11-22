/**
 * All site content in one place.
 * The photo goes in `public/me.jpg` (or .png/.webp): if missing, the card shows the initials.
 */

export const profile = {
  name: "Filippo Odorico",
  initials: "FO",
  birthDate: "2008-04-26",
  location: "Italy",
  timeZone: "Europe/Rome",
  email: "filippo.odorico@vdxtechnologies.com",
  site: "https://filippoodorico.com",
  /** The fields I am still choosing between. */
  fields: ["aerospace", "mechatronics"],
  socials: [
    { id: "vdx", label: "VDX Technologies", href: "https://vdxtechnologies.com", handle: "vdxtechnologies.com" },
    { id: "github", label: "GitHub", href: "https://github.com/ramtzythemind", handle: "@ramtzythemind" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/filippo-odorico/", handle: "Filippo Odorico" },
    { id: "x", label: "X", href: "https://x.com/ramtzyTheMind", handle: "ramtzyTheMind" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/filippo_odorico", handle: "@filippo_odorico" },
  ],
} as const;

export type SocialId = (typeof profile.socials)[number]["id"];
