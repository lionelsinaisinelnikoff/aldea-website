"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Users, BarChart3, ShieldCheck, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CenterDemoModal } from "@/components/SignUpModals";

export default function ForCenters() {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="pt-20 bg-surface">
        <div className="container py-12 md:py-16 max-w-3xl">
          <div className="uppercase tracking-[2.5px] text-xs text-sage-green font-semibold mb-2">FOR CHILDCARE CENTERS, PRESCHOOLS &amp; SCHOOLS</div>
          <h1 className="display-lg tracking-[-1.6px]">Run your center with joy.<br />Make every parent feel closer.</h1>
          <p className="mt-5 text-xl text-on-surface-variant">One platform that gives teachers time back and gives families the village experience they crave.</p>

          <div className="mt-8">
            <button onClick={() => setShowDemo(true)} className="btn btn-primary px-9 py-4 text-base">Book your private pilot demo</button>
            <Link href="/pricing" className="ml-4 text-sm text-sage-green hover:underline inline-flex items-center">See B2B pricing <ArrowRight className="ml-1 w-3.5" /></Link>
          </div>
        </div>
      </div>

      {/* Value for Centers */}
      <section className="section">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: <Clock className="w-5 h-5" />, title: "Save 45–70 minutes a day", desc: "Bulk posting, smart templates, quick attendance, and one-tap rich media. Teachers spend less time on admin, more time with children." },
              { icon: <Users className="w-5 h-5" />, title: "Parents who feel seen stay longer", desc: "Real-time beautiful updates turn anxious parents into raving fans. Our pilot centers saw NPS rise 18–24 points." },
              { icon: <BarChart3 className="w-5 h-5" />, title: "Data that actually helps", desc: "Understand engagement, spot trends, prove your quality to parents and regulators. AI summaries for leadership included in higher tiers." },
            ].map((v, i) => (
              <div key={i} className="bento-card card p-8">
                <div className="text-sage-green mb-4">{v.icon}</div>
                <div className="font-serif text-2xl tracking-tight mb-3">{v.title}</div>
                <p className="text-on-surface-variant">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mock Educator Dashboard Teaser */}
      <section className="section bg-surface-container border-y">
        <div className="container">
          <div className="flex justify-between items-end mb-6">
            <div>
              <div className="label-lg text-sage-green">WHAT EDUCATORS SEE</div>
              <h3 className="headline-lg tracking-tight mt-1">A workspace that feels calm, not chaotic.</h3>
            </div>
            <button onClick={() => setShowDemo(true)} className="btn btn-secondary hidden md:flex">See it live in your demo</button>
          </div>

          <div className="card p-8 bg-white">
            <div className="flex items-center gap-3 mb-6 text-sm border-b pb-4">
              <div className="font-medium">The Little Sprouts • Class Butterflies (3–4 yrs)</div>
              <div className="badge badge-b2b">12 children • 9 present</div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 text-sm">
              <div>
                <div className="font-medium mb-3 text-on-surface-variant">Today’s Moments</div>
                <div className="space-y-3 text-on-surface-variant">
                  <div className="p-3 bg-surface-container-low rounded-lg">🌿 Outdoor exploration — 8 photos, 2 voice notes from Aisha</div>
                  <div className="p-3 bg-surface-container-low rounded-lg">🎨 Clay work — Zain’s first sculpture. 3 parents replied already.</div>
                </div>
              </div>
              <div>
                <div className="font-medium mb-3 text-on-surface-variant">Quick Actions</div>
                <div className="flex flex-wrap gap-2">
                  {["Post to all parents", "Mark attendance", "Send private note to family", "Generate daily report", "Invite new circle member"].map((a, i) => (
                    <div key={i} className="px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-xs">{a}</div>
                  ))}
                </div>
                <div className="mt-6 text-xs text-sage-green">+ AI Assist: “Write a warm note about today’s nature walk”</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pilot & Trust */}
      <section className="section">
        <div className="container max-w-3xl">
          <div className="text-center">
            <ShieldCheck className="mx-auto mb-4 text-sage-green" size={32} />
            <h3 className="font-serif text-3xl tracking-tight">Pilot program — UAE &amp; GCC first</h3>
            <p className="mt-4 text-on-surface-variant">We are currently onboarding a small cohort of premium international schools and daycares. 3-month heavily discounted pilots with full onboarding, custom training, and direct feedback loop with our product team.</p>
            <button onClick={() => setShowDemo(true)} className="btn btn-primary mt-8">Request your pilot slot</button>
          </div>
        </div>
      </section>

      <Footer />
      <CenterDemoModal isOpen={showDemo} onClose={() => setShowDemo(false)} />
    </div>
  );
}
