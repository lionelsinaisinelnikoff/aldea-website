import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const features = [
  { cat: "Communication", title: "Rich Timeline & Moments", free: true, prem: true, b2b: true, desc: "Photos, video, audio, drawings. Instant, private, beautiful." },
  { cat: "Communication", title: "Two-way Chat & Comments", free: true, prem: true, b2b: true, desc: "Parents ↔ Educators ↔ Extended family. Context preserved." },
  { cat: "Village Circles", title: "Care Circles & Roles", free: true, prem: true, b2b: true, desc: "Grandparents, nannies, co-parents. Granular permissions." },
  { cat: "Memories & AI", title: "Smart Albums & Search", free: false, prem: true, b2b: true, desc: "AI organizes by milestone, season, emotion, activity." },
  { cat: "Memories & AI", title: "Child Journey Insights", free: false, prem: true, b2b: "admin", desc: "Weekly AI summaries, milestone tracking, gentle recommendations." },
  { cat: "Memories & AI", title: "Premium Print Keepsakes", free: false, prem: true, b2b: true, desc: "Auto-generated books. $29–69. Stunning quality." },
  { cat: "Educator Tools", title: "Bulk Posting & Templates", free: false, prem: false, b2b: true, desc: "Save hours. One post reaches every relevant family." },
  { cat: "Educator Tools", title: "Attendance & Daily Reports", free: false, prem: false, b2b: true, desc: "Simple, fast, compliant." },
  { cat: "Admin & Compliance", title: "Analytics Dashboard", free: false, prem: false, b2b: true, desc: "Parent engagement, trends, ROI proof for leadership." },
  { cat: "Admin & Compliance", title: "Privacy Controls & Audit Logs", free: true, prem: true, b2b: true, desc: "Full export, deletion, consent management. Enterprise ready." },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="pt-20 bg-surface">
        <div className="container py-12">
          <h1 className="headline-lg tracking-tight max-w-2xl">Every feature designed to make the village feel real — and private.</h1>
          <p className="mt-3 text-on-surface-variant max-w-md">Free core for connection. Premium for memory and insight. B2B for operational love.</p>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b text-left text-xs uppercase tracking-widest text-on-surface-variant">
                  <th className="py-3 pr-6 font-medium">Feature</th>
                  <th className="py-3 px-4 font-medium text-center">Free</th>
                  <th className="py-3 px-4 font-medium text-center">Plus / Premium</th>
                  <th className="py-3 px-4 font-medium text-center">B2B Centers</th>
                </tr>
              </thead>
              <tbody>
                {features.map((f, i) => (
                  <tr key={i} className="border-b hover:bg-surface-container-low/60">
                    <td className="py-5 pr-6">
                      <div className="font-medium">{f.title}</div>
                      <div className="text-on-surface-variant text-xs mt-0.5">{f.desc}</div>
                    </td>
                    <td className="px-4 text-center text-xs">{f.free ? <span className="text-sage-green font-medium">✓</span> : "—"}</td>
                    <td className="px-4 text-center text-xs">{f.prem ? <span className="text-primary font-medium">✓</span> : "—"}</td>
                    <td className="px-4 text-center text-xs">{f.b2b ? <span className="text-deep-moss font-medium">✓</span> : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 text-center">
            <Link href="/pricing" className="btn btn-primary">See exact pricing &amp; plans</Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
