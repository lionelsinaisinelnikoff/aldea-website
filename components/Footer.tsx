import Link from "next/link";
import { ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-deep-moss text-soft-cream border-t border-white/10">
      <div className="container py-16">
        <div className="grid md:grid-cols-12 gap-x-8 gap-y-12">
          {/* Brand + Mission */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-white/30">
                <img src="/brand/aldea-logo.png" alt="Aldea" className="w-full h-full object-cover" />
              </div>
              <span className="font-serif text-2xl tracking-tight">aldea</span>
            </div>
            <p className="text-soft-cream/80 max-w-sm text-[15px] leading-relaxed">
              A private digital village where families and educators raise children together — 
              with joy, trust, and zero compromise on privacy.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs text-soft-cream/60">
              <ShieldCheck className="w-4 h-4" /> Privacy-first • GDPR &amp; COPPA ready • End-to-end encrypted
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2 text-sm">
            <div className="font-semibold mb-4 tracking-wide text-xs uppercase text-white/50">Discover</div>
            <div className="space-y-2.5 text-soft-cream/90">
              <Link href="/for-parents" className="block hover:text-white transition">For Parents</Link>
              <Link href="/for-centers" className="block hover:text-white transition">For Centers &amp; Educators</Link>
              <Link href="/features" className="block hover:text-white transition">Features</Link>
              <Link href="/pricing" className="block hover:text-white transition">Pricing</Link>
            </div>
          </div>

          <div className="md:col-span-2 text-sm">
            <div className="font-semibold mb-4 tracking-wide text-xs uppercase text-white/50">Company</div>
            <div className="space-y-2.5 text-soft-cream/90">
              <Link href="/about" className="block hover:text-white transition">Our Story</Link>
              <Link href="/about#values" className="block hover:text-white transition">Values &amp; Trust</Link>
              <a href="mailto:hello@aldea.com" className="block hover:text-white transition">Contact</a>
              <Link href="/privacy" className="block hover:text-white transition">Privacy &amp; Safety</Link>
            </div>
          </div>

          <div className="md:col-span-3 text-sm">
            <div className="font-semibold mb-4 tracking-wide text-xs uppercase text-white/50">For Centers</div>
            <div className="space-y-3">
              <Link 
                href="/for-centers#demo" 
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 px-5 py-2 text-sm font-medium transition"
              >
                Request a demo
              </Link>
              <div className="text-[13px] text-soft-cream/70 leading-snug pt-1">
                Pilot program open in UAE, Singapore &amp; GCC.<br />Premium international schools &amp; daycares welcome.
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-soft-cream/60">
          <div>
            © {year} Aldea Technologies. Built with love for every village. Not for sale. Never will be.
          </div>
          <div className="flex gap-x-5">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <a href="https://github.com/lionelsinaisinelnikoff/aldea-website" target="_blank" className="hover:text-white">Open source heart</a>
          </div>
          <div className="flex items-center gap-1.5">
            Made for the ones who show up every day <Heart className="w-3.5 h-3.5 inline text-blush-clay" />
          </div>
        </div>
      </div>
    </footer>
  );
}
