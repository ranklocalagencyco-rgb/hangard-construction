import type { Silo } from "./types";

export const site = {
  name: "Hangard Construction",
  shortName: "Hangard",
  tagline: "Built around you. Finished to perfection.",
  description:
    "Premium construction and renovation across West London, the Chilterns and prime central London. Built around you. Finished to perfection.",
  // Canonical/base URL. Drives canonical tags, OG/Twitter image, schema, sitemap, robots, llms.
  url: "https://hg-construction.co.uk",
  phoneDisplay: "07734 903439",
  phoneHref: "+447734903439",
  phoneIntl: "+44 7734 903439",
  phoneNote: "",
  /** public contact address; the forms deliver to the same inbox (lib/forms.ts INBOX, kept separate because FormSubmit activation is per address) */
  email: "hangardconstruction@gmail.com",
  addressLines: ["Hangard Construction", "3 Anderson Close, Harefield", "Uxbridge, UB9 6HF"],
  /** structured NAP, keep byte-identical to the Google Business Profile */
  address: {
    street: "3 Anderson Close",
    locality: "Harefield",
    postTown: "Uxbridge",
    region: "Greater London",
    postcode: "UB9 6HF",
    country: "GB",
  },
  hours: "Mon–Sat, 8am–6pm",
  base: "Harefield",
  regionBlurb:
    "From our Harefield base we serve homeowners across West London, the Chilterns, Hertfordshire, Berkshire and prime central London.",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/hangardconstructionltd/", icon: "instagram" as const },
    { label: "Facebook", href: "https://www.facebook.com/Hangardconstruction/", icon: "facebook" as const },
  ],
} as const;

/** The three service silos and their hub pages. */
export const silos: Record<Silo, { label: string; href: string; eyebrow: string }> = {
  services: {
    label: "Construction Services",
    href: "/services",
    eyebrow: "Construction",
  },
  installations: {
    label: "Installations",
    href: "/installations",
    eyebrow: "Installations",
  },
  maintenance: {
    label: "Property Maintenance & Outdoor",
    href: "/maintenance",
    eyebrow: "Maintenance & outdoor",
  },
};

export const siloOrder: Silo[] = ["services", "installations", "maintenance"];

/** Region groupings for the service-areas hub (order matters). */
export const regions: { name: string; slugs: string[] }[] = [
  {
    name: "Buckinghamshire & the Chilterns",
    slugs: [
      "amersham",
      "beaconsfield",
      "burnham",
      "chalfont",
      "chesham",
      "denham",
      "farnham-common",
      "gerrards-cross",
      "iver",
      "stoke-poges",
    ],
  },
  {
    name: "Prime central & west London",
    slugs: [
      "kensington",
      "chelsea",
      "fulham",
      "holland-park",
      "mayfair",
      "knightsbridge",
      "central-london",
      "putney",
    ],
  },
  {
    name: "Hillingdon & Harrow",
    slugs: [
      "harefield",
      "ickenham",
      "uxbridge",
      "ruislip",
      "eastcote",
      "northwood",
      "pinner",
      "hatch-end",
      "stanmore",
    ],
  },
  { name: "West London", slugs: ["ealing", "chiswick", "richmond"] },
  { name: "Hertfordshire", slugs: ["watford", "rickmansworth", "chorleywood"] },
  { name: "Berkshire", slugs: ["ascot", "bracknell", "windsor"] },
];

export const serviceHref = (silo: Silo, slug: string) => `/${silo}/${slug}`;
export const areaHref = (slug: string) => `/service-areas/${slug}`;
