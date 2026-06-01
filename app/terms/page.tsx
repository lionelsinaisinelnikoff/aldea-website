import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="pt-20 container py-16 max-w-3xl">
        <h1 className="headline-lg">Terms of Service</h1>
        <div className="prose prose-neutral mt-8 text-[15px]">
          <p>By using Aldea you agree to treat every child’s data with the respect it deserves. You will not misuse the platform, post harmful content, or attempt to scrape or reverse-engineer the service.</p>
          <p>Free accounts may be suspended for abuse. Paid subscriptions can be cancelled anytime. Refunds are handled case-by-case with a focus on fairness.</p>
          <p>We reserve the right to evolve the product (we will never remove the free core experience without offering a graceful path).</p>
          <p className="text-xs mt-10 text-on-surface-variant">Last updated June 2026. Full legal terms available upon request.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
