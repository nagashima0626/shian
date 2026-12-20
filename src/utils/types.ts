export interface SocialLink {
  label: string;
  url: string;
}

export interface SiteConfig {
  siteName: string;
  siteDescription: string;
  siteUrl?: string;
  ogImage?: string;
  logo: {
    text: string;
    image?: string;
    alt?: string;
  };
  keyvisual?: {
    image?: string;
    alt?: string;
  };
  contact: {
    email?: string;
    note?: string;
    formEnabled?: boolean;
    formName?: string;
  };
  socialLinks?: SocialLink[];
  copyrightOwner: string;
}

export interface TrackItem {
  number: number;
  title: string;
  youtube?: string;
}

export interface CreditItem {
  role: string;
  name: string;
}

export interface ReleaseItem {
  slug: string;
  title: string;
  releaseDate: string;
  event?: string;
  jacket?: string;
  sortOrder?: number;
  tracks?: TrackItem[];
  credits?: CreditItem[];
  youtube?: string;
  booth?: string;
  description?: string;
}

export interface InfoItem {
  id?: string;
  date: string;
  title: string;
  body: string;
  link?: string;
  linkLabel?: string;
  image?: string;
  imageAlt?: string;
  sortOrder?: number;
}

export interface BiographySection {
  heading?: string;
  body: string;
}

export interface BiographyMember {
  name: string;
  role?: string;
  bio?: string;
}

export interface BiographyData {
  image?: string;
  imageAlt?: string;
  summary?: string;
  sections?: BiographySection[];
  members?: BiographyMember[];
}

export interface GoodsItem {
  id?: string;
  name: string;
  description?: string;
  price?: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  linkLabel?: string;
  sortOrder?: number;
}

export interface GoodsData {
  shopUrl?: string;
  shopLabel?: string;
  items?: GoodsItem[];
}
