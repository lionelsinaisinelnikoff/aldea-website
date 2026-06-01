import { ShieldCheck, Users, Award, Lock } from "lucide-react";

export default function TrustBar() {
  const items = [
    { icon: Users, label: "2,400+ families" },
    { icon: Award, label: "47 centers trust us" },
    { icon: Lock, label: "End-to-end encrypted" },
    { icon: ShieldCheck, label: "GDPR • COPPA ready" },
  ];

  return (
    <div className="border-y border-outline-variant/30 bg-surface-container-low/50">
      <div className="container py-5">
        <div className="flex flex-wrap justify-center md:justify-between gap-x-8 gap-y-3 text-sm text-on-surface-variant">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-2.5">
              <item.icon className="w-4 h-4 text-sage-green" />
              <span className="font-medium tracking-tight">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
