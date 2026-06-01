import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="pt-20 container py-16 max-w-3xl">
        <h1 className="headline-lg">Privacy &amp; Safety at Aldea</h1>
        <p className="mt-4 text-on-surface-variant">We take this more seriously than anything else. Your child’s story is not for sale. Ever.</p>

        <div className="prose prose-neutral mt-10 text-[15px]">
          <h3>Data Ownership</h3>
          <p>You (the parent or legal guardian) own every photo, video, note, and insight. We store it encrypted. We make it easy to export or permanently delete at any time.</p>

          <h3>What We Do Not Do</h3>
          <ul>
            <li>We do not sell, rent, or trade your family’s data.</li>
            <li>We do not use your child’s moments to train public AI models.</li>
            <li>We do not show ads to families on the free plan.</li>
            <li>We do not share identifiable information with third parties except when required for secure print fulfillment (with your explicit consent).</li>
          </ul>

          <h3>Compliance</h3>
          <p>Aldea is built GDPR, PDPA, and UAE Federal Data Protection Law ready. For centers we provide Data Processing Agreements and audit logs. COPPA considerations are core to our kid-first design.</p>

          <p className="mt-8 text-xs text-on-surface-variant">Full policy and DPA available upon request to legal@aldea.com. This is a summary for transparency.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
