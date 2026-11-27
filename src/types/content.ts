export type Photo = {
  /** Path under /public */
  src: string;
  alt: string;
};

export type LinkItem = {
  label: string;
  href: string;
};

export type Experience = {
  slug: string;
  title: string;
  summary: string;
  href: string;
  image: Photo;
};

export type TrustItem = {
  title: string;
  detail: string;
  href?: string;
};

export type Location = {
  slug: string;
  name: string;
  description: string;
  supportLabel: string;
  supportHours: string;
  /** WhatsApp number in international format, digits only */
  supportWhatsApp: string;
  directionsHref?: string;
  href: string;
  image: Photo;
};

export type Course = {
  slug: string;
  title: string;
  summary: string;
  linkLabel: string;
  href: string;
};

export type Language = {
  code: string;
  label: string;
  href: string;
};
