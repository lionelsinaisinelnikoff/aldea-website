"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Users, School, Heart, Sparkles, Lock, Baby } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrustBar from "@/components/TrustBar";
import { ParentJoinModal, CenterDemoModal } from "@/components/SignUpModals";

export default function AldeaHomepage() {
  const [showParentModal, setShowParentModal] = useState(false);
  const [showCenterModal, setShowCenterModal] = useState(false);

  const testimonials = [
    {
      quote: "I finally feel like my parents are part of the everyday magic instead of just hearing about it at pickup. My daughter’s grandparents in Singapore watch her first steps the same afternoon.",
      name: "Layla Al-Mansouri",
      role: "Mother of two • Abu Dhabi",
    },
    {
      quote: "The admin tools saved our teachers almost an hour every day. But the real win? Parent satisfaction scores went from 72 to 94 in one term. They feel seen.",
      name: "Dr. Rania Haddad",
      role: "Director • Little Oaks International",
    },
    {
      quote: "The AI insights are spooky-good in the best way. It noticed our son was suddenly less engaged with art and flagged it gently. Turned out he needed new glasses. That’s the village I always wanted.",
      name: "Omar & Samira K.",
      role: "Parents of Zain, 4 • Dubai",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="transparent" />

      {/* HERO — Warm, Dual-Audience, Emotionally Resonant */}
      <section className="pt-20 pb-12 md:pt-24 md:pb-20 bg-surface">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center pt-8 md:pt-12">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold tracking-[1.5px] mb-6">
              A PRIVATE DIGITAL VILLAGE
            </div>

            <h1 className="display-lg font-semibold tracking-[-1.8px] leading-[1.05] text-balance">
              It takes a village<br />to raise a child.<br />
              <span className="text-primary">Now it has a home.</span>
            </h1>

            <p className="mt-6 text-xl md:text-2xl text-on-surface-variant max-w-[38ch] mx-auto leading-tight">
              Private. Joyful. Built for the people who love your child most.
            </p>

            {/* Dual CTAs — The heart of the hybrid model */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowParentModal(true)}
                className="btn btn-primary text-base px-9 py-4 flex items-center justify-center gap-3 group"
              >
                Join your village — it’s free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </button>
              <button
                onClick={() => setShowCenterModal(true)}
                className="btn btn-secondary text-base px-8 py-4 flex items-center justify-center gap-3"
              >
                Book a demo for your center
                <School className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-3.5 text-xs text-on-surface-variant">Free forever for families • 30-day pilot for centers</p>
          </div>

          {/* Trust strip visual */}
          <div className="mt-14 md:mt-16">
            <TrustBar />
          </div>
        </div>
      </section>

      {/* VALUE PROPS — Warm & Concrete */}
      <section className="section bg-surface-container-low">
        <div className="container">
          <div className="text-center mb-12">
            <div className="label-lg text-sage-green">WHY FAMILIES &amp; CENTERS CHOOSE ALDEA</div>
            <h2 className="headline-lg mt-3 tracking-tight">Everything you need to raise a child together.<br />Nothing you don’t.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Baby className="w-5 h-5" />,
                title: "Never miss the magic",
                desc: "Rich photo, video & voice moments shared instantly with exactly the people you choose — grandparents across oceans, your nanny, or the whole extended family.",
              },
              {
                icon: <Sparkles className="w-5 h-5" />,
                title: "AI that feels like love",
                desc: "Premium families get gentle, private insights: milestone tracking, smart albums, and personalized ‘what made them light up this week’ summaries. No creepy data mining.",
              },
              {
                icon: <Lock className="w-5 h-5" />,
                title: "Privacy that actually means it",
                desc: "End-to-end encrypted. You own every memory. We will never sell your child’s story. Built from day one for the highest standards in the world.",
              },
            ].map((v, i) => (
              <div key={i} className="bento-card card p-8 flex flex-col">
                <div className="w-10 h-10 rounded-2xl bg-secondary-container text-on-secondary-container flex items-center justify-center mb-5">
                  {v.icon}
                </div>
                <div className="font-serif text-[21px] tracking-[-0.3px] leading-none mb-3">{v.title}</div>
                <p className="text-[15px] text-on-surface-variant flex-1 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — The Village in 3 Acts */}
      <section className="section">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <div className="label-lg text-primary">THREE SIMPLE ACTS</div>
            <h2 className="headline-lg mt-3 tracking-tight">How the village comes alive</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { num: "01", title: "Capture the moment", desc: "Educators or parents post a photo, a voice note, a painting. It lands safely in the child’s private timeline." },
              { num: "02", title: "Share with the right people", desc: "Your chosen circle — grandparents, co-parents, godparents — sees it instantly. Beautiful notifications, never noisy." },
              { num: "03", title: "Understand the journey", desc: "Premium families receive warm AI insights that turn scattered moments into a story you can actually feel and act on." },
            ].map((step, idx) => (
              <div key={idx} className="relative pl-3 border-l-2 border-sage-green/30">
                <div className="font-mono text-xs tracking-[3px] text-sage-green mb-2">{step.num}</div>
                <div className="font-serif text-2xl tracking-tight mb-3">{step.title}</div>
                <p className="text-on-surface-variant text-[15px] leading-snug">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DUAL AUDIENCE DEEPER TEASERS */}
      <section className="section bg-surface-container">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Parents card */}
            <div className="card p-9 md:p-10 flex flex-col">
              <div className="uppercase tracking-[2px] text-xs font-semibold text-sage-green mb-3">FOR FAMILIES</div>
              <h3 className="font-serif text-3xl tracking-[-0.6px] leading-none">Free for every parent.<br />Premium when you want more.</h3>
              <p className="mt-5 text-[15px] text-on-surface-variant flex-1">
                The core experience — timelines, rich sharing, circles, and comments — is and will always be completely free. 
                Plus and Premium unlock beautiful AI keepsakes, unlimited storage, and the insights that help you parent with more presence.
              </p>
              <div className="flex gap-3 mt-7">
                <Link href="/for-parents" className="btn btn-secondary flex-1 justify-center">Explore for parents</Link>
                <button onClick={() => setShowParentModal(true)} className="btn btn-primary flex-1 justify-center">Join free today</button>
              </div>
            </div>

            {/* Centers card */}
            <div className="card p-9 md:p-10 flex flex-col bg-deep-moss text-soft-cream border-none">
              <div className="uppercase tracking-[2px] text-xs font-semibold text-blush-clay mb-3">FOR CENTERS &amp; EDUCATORS</div>
              <h3 className="font-serif text-3xl tracking-[-0.6px] leading-none text-white">Run beautifully.<br />Delight every family.</h3>
              <p className="mt-5 text-[15px] text-soft-cream/80 flex-1">
                One platform for operations and parent joy. Attendance, rich communication, analytics, and AI that actually helps teachers — all while parents feel closer than ever. 
                The tool that increases retention and NPS.
              </p>
              <div className="flex gap-3 mt-7">
                <Link href="/for-centers" className="btn flex-1 justify-center bg-white/10 hover:bg-white/15 text-white border-white/30">See center benefits</Link>
                <button onClick={() => setShowCenterModal(true)} className="btn btn-primary flex-1 justify-center">Request pilot demo</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — Real emotional weight */}
      <section className="section">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <div className="label-lg text-sage-green">REAL VILLAGES, REAL JOY</div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bento-card card p-8 flex flex-col">
                <div className="flex-1 text-[15px] leading-relaxed italic">“{t.quote}”</div>
                <div className="mt-8 pt-6 border-t text-sm">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-on-surface-variant text-xs">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA — Conversion focused */}
      <section className="section bg-primary text-white">
        <div className="container text-center">
          <h2 className="font-serif text-4xl md:text-5xl tracking-[-1.2px] max-w-[18ch] mx-auto">Your village is waiting.</h2>
          <p className="mt-4 text-xl text-white/80 max-w-md mx-auto">Start free in under 60 seconds. Or let us show your center exactly how it works.</p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setShowParentModal(true)} className="btn bg-white text-primary hover:bg-white/90 px-10 py-4 text-base">
              Create my free account
            </button>
            <button onClick={() => setShowCenterModal(true)} className="btn border-white/70 text-white hover:bg-white/10 px-9 py-4 text-base">
              Book a center demo
            </button>
          </div>
          <p className="text-white/50 text-xs mt-5">No credit card. No ads. Ever.</p>
        </div>
      </section>

      <Footer />

      {/* Modals */}
      <ParentJoinModal isOpen={showParentModal} onClose={() => setShowParentModal(false)} />
      <CenterDemoModal isOpen={showCenterModal} onClose={() => setShowCenterModal(false)} />
    </div>
  );
}
