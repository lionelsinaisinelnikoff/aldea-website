"use client";

import React from "react";
import { Check, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface PricingCardProps {
  tier: string;
  price: string | React.ReactNode;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  highlight?: boolean;
  badge?: string;
  variant?: "parent" | "b2b";
}

export default function PricingCard({
  tier,
  price,
  period,
  description,
  features,
  cta,
  ctaHref,
  onCtaClick,
  highlight = false,
  badge,
  variant = "parent",
}: PricingCardProps) {
  return (
    <div
      className={cn(
        "card flex flex-col h-full p-7 md:p-8 relative",
        highlight && "ring-1 ring-primary shadow-xl border-primary/20"
      )}
    >
      {badge && (
        <div className="absolute -top-3 right-6">
          <span className="badge badge-premium text-[10px] px-4 py-1 shadow">{badge}</span>
        </div>
      )}

      <div>
        <div className="flex items-baseline justify-between">
          <div className="font-serif text-2xl tracking-tight">{tier}</div>
          {variant === "parent" && price !== "Free" && (
            <div className="text-xs font-medium text-on-surface-variant">per month</div>
          )}
        </div>

        <div className="mt-4 flex items-baseline gap-1">
          <div className="font-serif text-5xl tracking-[-2.5px] font-semibold tabular-nums">
            {price}
          </div>
          {period && <div className="text-on-surface-variant text-sm ml-1">{period}</div>}
        </div>

        <p className="mt-3 text-[15px] text-on-surface-variant leading-snug">{description}</p>
      </div>

      <ul className="mt-7 space-y-3 text-sm flex-1">
        {features.map((feature, i) => (
          <li key={i} className="flex gap-3 text-on-surface">
            <Check className="w-4 h-4 mt-1 flex-shrink-0 text-sage-green" />
            <span className="text-[14.5px] leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      {ctaHref ? (
        <Link
          href={ctaHref}
          className={cn(
            "btn mt-8 w-full justify-center",
            highlight ? "btn-primary" : "btn-secondary"
          )}
        >
          {cta}
        </Link>
      ) : (
        <button
          onClick={onCtaClick}
          className={cn(
            "btn mt-8 w-full justify-center",
            highlight ? "btn-primary" : "btn-secondary"
          )}
        >
          {cta}
        </button>
      )}
    </div>
  );
}
