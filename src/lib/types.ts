import type { ImageMetadata } from 'astro';

export type LinkItem = {
  label: string;
  href: string;
};

export type FormFieldInputType = 'text' | 'email' | 'password' | 'tel' | 'number' | 'search' | 'url' | 'date';

export type MegaSection = {
  heading: string;
  links: LinkItem[];
};

export type MegaColumn = {
  sections: MegaSection[];
};

export type NavGroup = {
  label: string;
  href?: string;
  links?: LinkItem[];
  mega?: MegaColumn[];
};

export type SocialLink = {
  label: string;
  href: string;
  icon: 'facebook' | 'instagram' | 'twitter' | 'linkedin' | 'youtube';
};

export type CardItem = {
  title: string;
  description: string;
  href?: string;
  image?: ImageMetadata;
  eyebrow?: string;
  badge?: string;
  alt?: string;
  background?: string;
  buttonStyle?: 'primary' | 'outline';
  dotClass?: string;
  date?: string;
};

export type PricingPlan = {
  name: string;
  description: string;
  price: string;
  interval: string;
  badge?: string;
  features: string[];
  featured?: boolean;
  href?: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  image: ImageMetadata;
  background?: string;
  heading?: string;
  body?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ContactItem = {
  icon: ImageMetadata;
  label: string;
  values: { text: string; href?: string }[];
};

export type HeroData = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta?: LinkItem;
  secondaryCta?: LinkItem;
  image?: ImageMetadata;
  imageAlt?: string;
  floatingImages?: { image: ImageMetadata; alt: string; className: string }[];
  stats?: { label: string; value: string }[];
};

export type SectionIntro = {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
  light?: boolean;
};

export type FunFactItem = {
  value: string;
  suffix?: string;
  label: string;
};

export type PageSection =
  | { type: 'hero'; variant?: 'home-one' | 'home-two'; hero: HeroData }
  | { type: 'breadcrumb'; hero: HeroData }
  | { type: 'about-hero'; title: string; description: string }
  | { type: 'our-vision'; heading: string; paragraph: string; primaryCta?: { label: string; href: string }; secondaryCta?: { label: string; href: string } }
  | { type: 'fun-facts'; heading: string; description: string; stats: FunFactItem[] }
  | { type: 'our-mission'; heading: string; paragraph: string; cta?: { label: string; href: string } }
  | { type: 'request-demo'; subtitle?: string; heading: string; paragraph: string; benefits?: string[]; fields: { label: string; name: string; type?: FormFieldInputType | 'textarea'; placeholder: string }[]; submitLabel: string }
  | { type: 'split'; image: ImageMetadata; imageAlt: string; title: string; content: string[]; reverse?: boolean; dark?: boolean; bullets?: string[]; stats?: { label: string; value: string }[] }
  | { type: 'feature-split'; eyebrow: string; heading: string; subheading: string; description: string; bullets: string[]; image: ImageMetadata; imageAlt: string; reverse?: boolean; cta?: LinkItem; pt?: number; pb?: number }
  | { type: 'feature-grid'; intro: SectionIntro; items: CardItem[]; columns?: 2 | 3; layout?: 'default' | 'home-one' | 'home-two'; viewAllHref?: string }
  | { type: 'service-grid'; intro: SectionIntro; items: CardItem[]; viewAllHref?: string; pt?: number; pb?: number }
  | { type: 'integration-grid'; intro: SectionIntro; items: CardItem[] }
  | { type: 'steps'; intro: SectionIntro; image?: ImageMetadata; imageAlt?: string; accents?: { image: ImageMetadata; alt: string; className: string }[]; items: CardItem[]; bullets?: string[]; cta?: LinkItem }
  | { type: 'logo-strip'; logos: ImageMetadata[] }
  | { type: 'video-popup'; title: string; image: ImageMetadata; imageAlt: string; videoUrl?: string }
  | { type: 'pricing'; intro: SectionIntro; monthly: PricingPlan[]; yearly?: PricingPlan[]; compact?: boolean }
  | { type: 'compare'; intro: SectionIntro; rows: { feature: string; plans: ('check' | 'x' | string)[] }[]; planLabels: string[] }
  | { type: 'testimonials'; intro: SectionIntro; items: Testimonial[]; slider?: boolean }
  | { type: 'faq'; intro: SectionIntro; items: FaqItem[]; twoColumn?: boolean }
  | { type: 'service-detail'; activeTitle: string; heading: string; intro: string; items: { title: string; description: string }[]; image: ImageMetadata; imageAlt: string; caption: string }
  | { type: 'team'; intro: SectionIntro; items: CardItem[] }
  | { type: 'blog'; intro: SectionIntro; featured?: CardItem; items: CardItem[] }
  | { type: 'contact'; intro?: SectionIntro; image?: ImageMetadata; imageAlt?: string; items: ContactItem[]; formTitle?: string; formDescription?: string; fields: { label: string; name: string; type?: FormFieldInputType | 'textarea'; placeholder: string }[]; submitLabel: string }
  | { type: 'legal'; intro: SectionIntro; blocks: { title: string; paragraphs: string[] }[] }
  | { type: 'auth'; variant?: 'card'; intro: SectionIntro; fields: { label: string; name: string; type?: FormFieldInputType; placeholder: string; half?: boolean }[]; submitLabel: string; helperLinks?: LinkItem[]; helperPrefix?: string; forgotPasswordHref?: string; termsText?: string; sideTitle?: string; sideDescription?: string; sideImage?: ImageMetadata }
  | { type: 'utility'; intro: SectionIntro; items?: CardItem[] }
  | { type: 'cta'; title: string; description: string; primaryCta: LinkItem; secondaryCta?: LinkItem }
  | { type: 'style-guide' }
  | { type: 'licenses-cards'; items: { title: string; description: string; href?: string }[] }
  | {
      type: 'blog-detail';
      category: string;
      categoryColor?: string;
      title: string;
      date: string;
      heroImage: ImageMetadata;
      heroImageAlt?: string;
      body: { heading?: string; paragraphs: string[] }[];
      conclusion: { heading: string; paragraph: string };
      author: { name: string; role: string; avatar: ImageMetadata };
      relatedPosts: CardItem[];
    };

export type ServiceDetailData = {
  slug: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  items: { title: string; description: string }[];
  image: ImageMetadata;
  imageAlt: string;
  caption: string;
};

export type FeatureDetailData = {
  slug: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  items: { title: string; description: string }[];
  image: ImageMetadata;
  imageAlt: string;
  caption: string;
};

export type IntegrationStep = {
  title: string;
  description: string;
};

export type IntegrationData = {
  slug: string;
  name: string;
  category: string;
  logo: ImageMetadata;
  stepsIntro: string;
  steps: IntegrationStep[];
  details: {
    title: string;
    intro: string;
    image: ImageMetadata;
    imageAlt: string;
    body: string;
  };
  collaborate: {
    title: string;
    paragraphs: string[];
  };
};

export type PageData = {
  slug: string;
  title: string;
  description: string;
  ogImage?: ImageMetadata;
  headerTheme?: 'light' | 'dark';
  headerTransparent?: boolean;
  footerVariant?: 'marketing' | 'simple' | 'with-cta';
  sections: PageSection[];
};
