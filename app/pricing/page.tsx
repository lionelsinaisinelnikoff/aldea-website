"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ParentJoinModal, CenterDemoModal } from "@/components/SignUpModals";
import { Check, ArrowRight } from "lucide-react";

const PARENT_PLANS = [
  {
    id: "free",
    name: "Free",
    priceMonthly: 0,
    priceAnnual: 0,
    desc: "The complete core experience. Always free. Forever.",
    features: [
      "Private family + educator timeline",
      "Rich photo, video & voice sharing",
      "Basic chat & comments with circles",
      "Join requests & role management",
      "Push notifications & gentle reminders",
      "Up to 3 care circles per child",
      "Basic search & filters",
    ],
    cta: "Join free now",
    highlight: false,
    badge: "Always free",
  },
  {
    id: "plus",
    name: "Plus",
    priceMonthly: 6.99,
    priceAnnual: 69,
    desc: "For families who want effortless memory preservation and light AI help.",
    features: [
      "Everything in Free, unlimited",
      "Unlimited HD storage + auto-backup",
      "Basic AI photo organization & smart albums",
      "15% discount on premium printed books",
      "Ad-light experience",
      "Priority email support",
    ],
    cta: "Start 14-day trial",
    highlight: false,
    badge: "Most popular",
  },
  {
    id: "premium",
    name: "Premium",
    priceMonthly: 12.99,
    priceAnnual: 129,
    desc: "The complete village experience — deep insights, beautiful keepsakes, family coordination.",
    features: [
      "Everything in Plus",
      "AI Child Journey Insights (milestones, summaries, personalized recommendations)",
      "Premium auto-generated & printable albums",
      "Advanced guardian & circle controls",
      "Early access to new features",
      "Priority phone & chat support",
      "Gift registry & activity booking perks",
    ],
    cta: "Start 14-day trial",
    highlight: true,
    badge: "Best value",
  },
];

const B2B_PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "$99–199 /mo or $1.50–2.50 per child",
    target: "Small daycares & home centers (<100 children)",
    features: [
      "Basic admin dashboard",
      "Attendance & daily reports",
      "Full parent communication (timeline, moments, chat)",
      "Basic engagement analytics",
      "Mobile apps for educators",
      "Email support",
    ],
    cta: "Start pilot",
    popular: false,
  },
  {
    id: "growth",
    name: "Growth",
    price: "$2.00–3.50 per child / month",
    target: "Established preschools & centers (100–400 children)",
    features: [
      "Everything in Starter +",
      "Stripe billing integration",
      "Bulk educator posting tools",
      "Advanced parent engagement analytics",
      "Class & activity management",
      "Priority chat support",
    ],
    cta: "Request demo",
    popular: true,
  },
  {
    id: "premium",
    name: "Premium / Chain",
    price: "Custom — typically $2.50–4.50+ / child",
    target: "Multi-site centers, international schools, networks",
    features: [
      "Everything in Growth +",
      "AI insights dashboard for leadership",
      "API & integrations access",
      "Compliance modules & audit logs",
      "Dedicated onboarding & training",
      "White-label options available",
    ],
    cta: "Talk to sales",
    popular: false,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom volume pricing",
    target: "Large districts & regional operators",
    features: [
      "Full platform + custom integrations",
      "Advanced opt-in aggregated insights",
      "SLA & dedicated success manager",
      "On-site or remote training programs",
      "Custom data residency options",
    ],
    cta: "Contact for proposal",
    popular: false,
  },
];

export default function PricingPage() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [showParentModal, setShowParentModal] = useState(false);
  const [showCenterModal, setShowCenterModal] = useState(false);
  const [b2bKids, setB2bKids] = useState(120);

  const discount = 0.17; // ~17% annual savings as per doc (15-20%)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="pt-20 pb-8 bg-surface">
        <div className="container text-center max-w-2xl mx-auto">
          <div className="label-lg text-primary tracking-widest">TRANSPARENT PRICING</div>
          <h1 className="headline-lg mt-3 tracking-[-1px]">Simple for families.<br />Powerful and fair for centers.</h1>
          <p className="mt-4 text-lg text-on-surface-variant">
            Core experience free for parents — always. Premium features for those who want the full magic.
            Centers pay for operational excellence and delighted families.
          </p>
        </div>
      </div>

      {/* PARENT PRICING — Critical per business model */}
      <section id="parents" className="section bg-surface-container-low border-b">
        <div className="container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="badge badge-free mb-2">FOR PARENTS &amp; FAMILIES</div>
              <h2 className="headline-lg tracking-tight">Free core. Premium delight.</h2>
            </div>
            <div className="hidden sm:block">
              <div className="toggle">
                <div
                  onClick={() => setBilling("monthly")}
                  className={`toggle-option ${billing === "monthly" ? "active" : ""}`}
                >
                  Monthly
                </div>
                <div
                  onClick={() => setBilling("annual")}
                  className={`toggle-option ${billing === "annual" ? "active" : ""}`}
                >
                  Annual <span className="text-[10px] text-sage-green font-normal">Save ~17%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PARENT_PLANS.map((plan) => {
              const price = billing === "monthly" ? plan.priceMonthly : plan.priceAnnual;
              const period = billing === "monthly" ? "/mo" : "/yr";
              const showPrice = plan.id === "free" ? "Free" : `$${price}`;

              return (
                <div key={plan.id} className={`card p-8 flex flex-col h-full ${plan.highlight ? "ring-1 ring-primary" : ""}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-serif text-2xl tracking-tight">{plan.name}</div>
                      {plan.badge && <span className="badge badge-premium text-[10px] mt-2 inline-block">{plan.badge}</span>}
                    </div>
                    {plan.id !== "free" && (
                      <div className="text-right">
                        <div className="font-serif text-4xl tracking-[-1.5px] tabular-nums font-semibold">{showPrice}</div>
                        <div className="text-xs text-on-surface-variant -mt-1">{period}</div>
                      </div>
                    )}
                    {plan.id === "free" && <div className="font-serif text-4xl tracking-tight font-semibold">Free</div>}
                  </div>

                  <p className="text-on-surface-variant mt-4 text-[15px] leading-snug">{plan.desc}</p>

                  <ul className="mt-7 space-y-3 text-sm flex-1">
                    {plan.features.map((f, idx) => (
                      <li key={idx} className="flex gap-3"><Check className="w-4 h-4 mt-0.5 text-sage-green flex-shrink-0" /> {f}</li>
                    ))}
                  </ul>

                  <button
                    onClick={() => setShowParentModal(true)}
                    className={`btn mt-8 w-full justify-center ${plan.highlight ? "btn-primary" : "btn-secondary"}`}
                  >
                    {plan.cta}
                  </button>
                  {plan.id !== "free" && <p className="text-center text-[10px] text-on-surface-variant mt-2">14-day free trial • Cancel anytime</p>}
                </div>
              );
            })}
          </div>

          <p className="text-center text-xs text-on-surface-variant mt-8 max-w-md mx-auto">
            One-time premium print books &amp; albums: $29–69 (Aldea takes 25–40% margin via partner). Marketplace commissions 5–15%.
          </p>
        </div>
      </section>

      {/* B2B PRICING — Exact from business model document */}
      <section className="section">
        <div className="container">
          <div className="max-w-2xl mb-9">
            <div className="badge badge-b2b mb-3">FOR CENTERS, SCHOOLS &amp; PROVIDERS</div>
            <h2 className="headline-lg tracking-tight">The sustainable engine.<br />Predictable revenue for us. Real ROI for you.</h2>
            <p className="mt-4 text-on-surface-variant">
              Institutions pay because Aldea saves educator time, improves compliance, and dramatically increases parent satisfaction and retention. 
              Free parent app creates the network effects that make centers more successful.
            </p>
          </div>

          {/* Simple B2B calculator */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center gap-4 bg-surface-container-low p-4 rounded-2xl">
            <div className="text-sm font-medium text-on-surface-variant">Estimate your monthly cost (Growth tier example):</div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="40"
                max="600"
                step="10"
                value={b2bKids}
                onChange={(e) => setB2bKids(parseInt(e.target.value))}
                className="w-48 accent-primary"
              />
              <div className="font-mono text-lg tabular-nums w-[92px]">{b2bKids} children</div>
              <div className="text-sm text-sage-green font-semibold">
                ≈ ${(b2bKids * 2.75).toFixed(0)} / month
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {B2B_PLANS.map((plan, index) => (
              <div key={index} className={`card p-7 flex flex-col h-full ${plan.popular ? "ring-1 ring-sage-green" : ""}`}>
                {plan.popular && <div className="badge badge-b2b mb-3 self-start">MOST CHOSEN</div>}
                <div className="font-serif text-[22px] tracking-tight">{plan.name}</div>
                <div className="text-sm text-on-surface-variant mt-1 h-9">{plan.target}</div>

                <div className="my-4 text-lg font-medium tracking-tight text-primary">{plan.price}</div>

                <ul className="space-y-[11px] text-sm flex-1">
                  {plan.features.map((f, fi) => (
                    <li key={fi} className="flex gap-2.5 text-on-surface"><Check className="w-4 h-4 mt-0.5 text-sage-green" />{f}</li>
                  ))}
                </ul>

                <button
                  onClick={() => setShowCenterModal(true)}
                  className={`btn mt-8 w-full justify-center ${plan.popular ? "btn-primary" : "btn-secondary"}`}
                >
                  {plan.cta} <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            ))}
          </div>

          <div className="text-center text-xs text-on-surface-variant mt-8">
            Annual contracts receive 15–20% discount. Payment processing via Stripe (standard fees apply). 
            Migration support and advanced AI modules quoted separately.
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-surface-container border-t">
        <div className="container max-w-3xl">
          <h3 className="font-serif text-2xl tracking-tight mb-8 text-center">Common questions</h3>
          <div className="space-y-6 text-[15px]">
            {[
              ["Is the core experience really always free for parents?", "Yes. We believe the village only works when every family can participate without friction. Premium features exist to delight those who want more memory preservation and insight — never to gatekeep connection."],
              ["How does the hybrid model work for centers?", "Centers pay a predictable subscription. Parents get the free app that makes them love the center even more. Everyone wins. This is the model proven by Brightwheel (B2B) + ClassDojo (parent premiums)."],
              ["What about data privacy?", "You own your child’s data. End-to-end encryption on memories. We do not sell data. We are building for the strictest standards (GDPR, PDPA, UAE data protection, COPPA). Full audit logs available to centers."],
              ["Can I switch plans later?", "Anytime. Upgrades are immediate and prorated. Downgrades take effect at the end of your billing cycle."],
            ].map(([q, a], i) => (
              <div key={i} className="border-l-2 border-sage-green pl-5">
                <div className="font-medium mb-1">{q}</div>
                <div className="text-on-surface-variant leading-relaxed">{a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <ParentJoinModal isOpen={showParentModal} onClose={() => setShowParentModal(false)} />
      <CenterDemoModal isOpen={showCenterModal} onClose={() => setShowCenterModal(false)} />
    </div>
  );
}
