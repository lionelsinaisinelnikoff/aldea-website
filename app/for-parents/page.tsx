"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Users, Baby } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ParentJoinModal } from "@/components/SignUpModals";

export default function ForParents() {
  const [showJoin, setShowJoin] = useState(false);

  const freeFeatures = [
    "Unlimited private timeline for each child",
    "Share photos, videos, voice notes, artwork",
    "Create & invite your care circle (grandparents, family, nannies)",
    "Two-way chat with educators & circle members",
    "Real-time notifications when something beautiful happens",
    "Kid profile with health notes, favorites, and important people",
  ];

  const premiumFeatures = [
    "AI Child Journey Insights — weekly summaries of what lights them up",
    "Smart albums that auto-organize by milestone, emotion, or activity",
    "Beautiful premium print books generated from real moments ($29–69)",
    "Advanced sharing controls and legacy permissions",
    "Priority support + early feature access",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="pt-20 bg-surface">
        <div className="container py-12 md:py-16 max-w-3xl">
          <div className="uppercase tracking-[2.5px] text-xs text-sage-green font-semibold mb-2">FOR PARENTS &amp; EXTENDED FAMILIES</div>
          <h1 className="display-lg tracking-[-1.6px]">The village your child deserves.<br />Finally digital.</h1>
          <p className="mt-5 text-xl text-on-surface-variant">Private. Warm. Yours. Free to start — premium when the memories matter most.</p>

          <div className="mt-8 flex gap-4">
            <button onClick={() => setShowJoin(true)} className="btn btn-primary px-8">Join free in 60 seconds</button>
            <Link href="/pricing#parents" className="btn btn-secondary px-8">See full pricing</Link>
          </div>
          <div className="text-xs mt-3 text-on-surface-variant flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5" /> End-to-end encrypted. You own every memory.</div>
        </div>
      </div>

      {/* Free vs Premium Differentiation */}
      <section className="section">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Free */}
            <div className="card p-9">
              <div className="badge badge-free mb-4">ALWAYS FREE — CORE EXPERIENCE</div>
              <h3 className="font-serif text-3xl tracking-tight mb-2">Everything you need to stay close</h3>
              <p className="text-on-surface-variant mb-7">The foundation of the village. No paywalls on connection.</p>
              <ul className="space-y-3.5 text-[15px]">
                {freeFeatures.map((f, i) => <li key={i} className="flex gap-3"><span className="text-sage-green mt-1">•</span> {f}</li>)}
              </ul>
              <button onClick={() => setShowJoin(true)} className="btn btn-secondary w-full mt-8">Create your free account</button>
            </div>

            {/* Premium */}
            <div className="card p-9 ring-1 ring-primary bg-white">
              <div className="badge badge-premium mb-4">PLUS &amp; PREMIUM</div>
              <h3 className="font-serif text-3xl tracking-tight mb-2">The full story of their childhood</h3>
              <p className="text-on-surface-variant mb-7">AI that notices what matters. Keepsakes you will treasure forever.</p>
              <ul className="space-y-3.5 text-[15px]">
                {premiumFeatures.map((f, i) => <li key={i} className="flex gap-3"><Sparkles className="w-4 h-4 mt-1 text-primary flex-shrink-0" /> {f}</li>)}
              </ul>
              <Link href="/pricing#parents" className="btn btn-primary w-full mt-8 flex justify-center gap-2">Compare Plus vs Premium <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Emotional + Privacy section */}
      <section className="section bg-deep-moss text-soft-cream">
        <div className="container max-w-3xl text-center">
          <Baby className="mx-auto mb-6 text-blush-clay" size={42} />
          <h2 className="font-serif text-4xl tracking-[-0.8px]">Your child’s story belongs to you.<br />Not to an algorithm.</h2>
          <p className="mt-5 text-lg text-soft-cream/80">We built Aldea because we were tired of beautiful photos disappearing into the void or being mined for ads. Every moment you share here is private, encrypted, and controlled by the people who love that child.</p>
          <div className="mt-8 inline-flex items-center gap-2 text-sm bg-white/10 px-5 py-2 rounded-full">
            <ShieldCheck className="w-4 h-4" /> GDPR, PDPA &amp; COPPA ready • Zero data sales • Full export &amp; deletion rights
          </div>
        </div>
      </section>

      <Footer />
      <ParentJoinModal isOpen={showJoin} onClose={() => setShowJoin(false)} />
    </div>
  );
}
