import type { Metadata } from "next";
import { Literata, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aldea — It takes a village to raise a child",
  description: "A private, secure, child-centric community platform connecting parents, family, and educators in a warm, joyful digital village. Free for families. Powerful tools for centers.",
  metadataBase: new URL("https://aldea-website.vercel.app"),
  icons: {
    icon: "/brand/aldea-logo.png",
  },
  openGraph: {
    title: "Aldea — The Modern Village for Raising Children",
    description: "Private timelines, AI-powered insights, and trusted circles for families. Operational excellence for the centers and educators who care for them.",
    images: [{ url: "/brand/aldea-logo.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${literata.variable} ${beVietnam.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-sans">
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
