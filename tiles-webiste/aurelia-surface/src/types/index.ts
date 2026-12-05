export type ProductCategory =
  | 'Porcelain Tiles'
  | 'Ceramic Tiles'
  | 'Vitrified Tiles'
  | 'Large Format Slabs'
  | 'Marble Effect Surfaces'
  | 'Stone Effect Surfaces'
  | 'Wood Effect Surfaces';

export type MaterialType =
  | 'Porcelain'
  | 'Ceramic'
  | 'Vitrified'
  | 'Marble Effect'
  | 'Natural Stone'
  | 'Large Format Slabs';

export type FinishType = 'Matte' | 'Polished' | 'Honed' | 'Textured' | 'Lappato';

export interface TechnicalSpec {
  waterAbsorption: string;
  breakingStrength: string;
  slipResistance: string;
  abrasionResistance: string;
  frostResistance: string;
  chemicalResistance: string;
  rectifiedEdge: string;
  variationShade: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  collectionSlug: string;
  collectionName: string;
  material: MaterialType;
  color: string;
  colorHex: string;
  finishes: FinishType[];
  defaultFinish: FinishType;
  sizes: string[];
  defaultSize: string;
  thickness: string;
  applications: string[];
  shortDescription: string;
  editorialNote: string;
  image: string;
  gallery: string[];
  featured: boolean;
  isNew: boolean;
  specs: TechnicalSpec;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  materialCategory: MaterialType;
  description: string;
  editorialStory: string;
  heroImage: string;
  secondaryImage: string;
  paletteSwatches: string[];
  keyFormats: string[];
  applications: string[];
}

export type ArticleCategory =
  | 'Tile Education'
  | 'Material Guides'
  | 'Installation Guides'
  | 'Buying Guides'
  | 'Design Inspiration'
  | 'Technical Knowledge'
  | 'Industry Insights';

export interface ArticleSection {
  heading: string;
  subheading?: string;
  paragraphs: string[];
  bulletPoints?: string[];
  comparisonRows?: {
    criterion: string;
    primary: string;
    secondary: string;
  }[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  topic: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: ArticleCategory;
  featuredImage: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  sections: ArticleSection[];
  relatedSlugs: string[];
  faqs: FAQItem[];
}

export type ProjectCategory =
  | 'Residential'
  | 'Commercial'
  | 'Hospitality'
  | 'Retail'
  | 'Office'
  | 'Luxury Villas';

export interface Project {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: ProjectCategory;
  year: string;
  architecturalFirm: string;
  areaSqm: string;
  summary: string;
  narrative: string;
  heroImage: string;
  secondaryImage: string;
  productSlugs: string[];
  collectionSlugs: string[];
}

export interface InspirationStory {
  id: string;
  slug: string;
  title: string;
  category: 'Architecture' | 'Materiality' | 'Kitchen & Bath' | 'Hospitality' | 'Trends';
  subtitle: string;
  image: string;
  excerpt: string;
  readTime: string;
  linkedCollectionSlug: string;
}

export type LanguageCode = 'EN' | 'IT' | 'FR' | 'DE';

export interface CountryMarket {
  code: string;
  name: string;
  region: string;
  currency: string;
  showroomLabel: string;
  sampleLeadTime: string;
}

export interface InquiryPayload {
  inquiryType: 'Sample Request' | 'Quotation Request' | 'General Inquiry' | 'Project Specification' | 'Dealer & Distributor' | 'Architect & Designer' | 'Builder & Contractor' | 'Developer Partnership';
  fullName: string;
  email: string;
  company: string;
  country: string;
  phone: string;
  product?: string;
  quantity?: string;
  projectDetails: string;
}
