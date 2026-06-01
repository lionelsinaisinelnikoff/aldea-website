// Aldea shared types — aligned with business model

export type ParentPlan = "free" | "plus" | "premium";

export type B2BTier = "starter" | "growth" | "premium" | "enterprise";

export interface ParentPlanDetails {
  id: ParentPlan;
  name: string;
  priceMonthly: number | null;
  priceAnnual: number | null;
  description: string;
  features: string[];
  highlight?: string;
  cta: string;
}

export interface B2BPlanDetails {
  id: B2BTier;
  name: string;
  priceNote: string;
  target: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  location?: string;
  avatar?: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  free: boolean;
  premium: boolean;
  b2b: boolean;
  icon?: string;
  category: "Communication" | "Memories & AI" | "Village Circles" | "Educator Tools" | "Admin & Compliance";
}
