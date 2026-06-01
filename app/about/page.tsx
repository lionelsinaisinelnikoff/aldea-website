import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="pt-20 bg-surface">
        <div className="container py-16 max-w-3xl">
          <div className="label-lg text-sage-green">OUR STORY</div>
          <h1 className="display-lg tracking-[-1.5px] mt-3">We built the village we wished we had.</h1>
        </div>
      </div>

      <div className="section">
        <div className="container prose prose-neutral max-w-3xl text-[15.5px] text-on-surface-variant">
          <p className="text-lg">Aldea began with one exhausted parent on a video call at 2 a.m. with grandparents on the other side of the world, trying to show them their grandchild’s first steps — and watching the moment get lost in a thousand group chats.</p>
          
          <p>We are parents, educators, and technologists who believe the proverb “It takes a village” is not poetry. It is infrastructure. And in 2026, that infrastructure deserves to be private, joyful, and worthy of the most important job in the world: raising a human.</p>

          <h3 className="font-serif text-2xl tracking-tight mt-12 mb-4 text-on-surface">What we believe</h3>
          <ul className="space-y-2">
            <li>• Your child’s memories are not content. They are sacred.</li>
            <li>• Connection should never require a credit card.</li>
            <li>• The best technology disappears and leaves only warmth.</li>
            <li>• Centers and teachers deserve tools that respect their time and their heart.</li>
            <li>• Privacy is not a feature. It is the foundation.</li>
          </ul>

          <div id="values" className="mt-14">
            <h3 className="font-serif text-2xl tracking-tight mb-4 text-on-surface">Joyful Modernism</h3>
            <p>Our design language (and our product philosophy) is called <span className="font-medium text-primary">Joyful Modernism</span> — warm terracotta, sage green, generous whitespace, organic shapes, and typography that feels like a well-loved book rather than a dashboard.</p>
            <p className="mt-3">We reject both cold corporate SaaS and juvenile “kiddie” design. This is a platform for serious, loving adults.</p>
          </div>
        </div>
      </div>

      <div className="section bg-surface-container">
        <div className="container text-center">
          <Link href="/pricing" className="btn btn-primary">Join the village</Link>
          <div className="mt-3 text-xs text-on-surface-variant">Built by parents who needed it. For every village that deserves better.</div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
