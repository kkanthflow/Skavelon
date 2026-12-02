/**
 * Single source of truth for verified company facts.
 * Everything here was carried over from the previous site or the company's
 * Udyam registration. Do not add clients, metrics or certifications that
 * cannot be verified.
 */
export const SITE = {
  name: "Skavelon",
  legalName: "Skavelon Technologies",
  tagline: "Engineering the Future.",
  url: "https://skavelon.com",
  email: "skavelontechnologies@gmail.com",
  phoneDisplay: "+91 63855 82453",
  phoneHref: "tel:+916385582453",
  location: "Puducherry, India",
  founded: "2026",
  registration: "Registered micro-enterprise under India's Ministry of MSME (Udyam), 2026",
  statement:
    "Skavelon is a product-driven technology company. We engineer digital products, custom software, web and mobile applications, and secure systems — and we are building products of our own.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/leak-qoara-60bb0b414/" },
    { label: "X / Twitter", href: "https://x.com/Skavelon" },
  ],
} as const;

export const NAV = [
  { label: "Services", href: "/services", index: "01" },
  { label: "Products", href: "/products", index: "02" },
  { label: "Work", href: "/work", index: "03" },
  { label: "Approach", href: "/approach", index: "04" },
  { label: "About", href: "/about", index: "05" },
  { label: "Careers", href: "/careers", index: "06" },
  { label: "Contact", href: "/contact", index: "07" },
] as const;
