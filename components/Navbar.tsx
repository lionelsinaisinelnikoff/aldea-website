"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Users, School, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface NavbarProps {
  variant?: "default" | "transparent";
}

export default function Navbar({ variant = "default" }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/for-parents", label: "For Parents", icon: Users },
    { href: "/for-centers", label: "For Centers", icon: School },
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "Our Story" },
  ];

  const isTransparent = variant === "transparent";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b transition-all",
        isTransparent
          ? "bg-white/80 backdrop-blur-xl border-white/40"
          : "bg-surface/95 backdrop-blur-md border-outline-variant/30"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-outline-variant/30 group-hover:ring-sage-green/40 transition-all">
            <img
              src="/brand/aldea-logo.png"
              alt="Aldea"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="font-serif text-2xl font-semibold tracking-tight text-on-surface">
              aldea
            </div>
            <div className="text-[9px] text-on-surface-variant -mt-1 tracking-[3px] font-medium">
              THE VILLAGE
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-on-surface-variant hover:text-on-surface transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all" />
            </Link>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/pricing"
            className="btn btn-ghost btn-sm text-on-surface-variant hover:text-on-surface"
          >
            Log in
          </Link>
          <Link href="/pricing#parents" className="btn btn-secondary btn-sm">
            Start free
          </Link>
          <Link
            href="/for-centers#demo"
            className="btn btn-primary btn-sm flex items-center gap-2"
          >
            Book demo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-on-surface"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t bg-surface"
          >
            <div className="container py-6 flex flex-col gap-4 text-base font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="py-2 text-on-surface-variant active:text-primary"
                >
                  {link.label}
                </Link>
              ))}
              <div className="h-px bg-outline-variant/30 my-2" />
              <Link
                href="/pricing"
                onClick={() => setIsOpen(false)}
                className="py-2 text-on-surface-variant"
              >
                Log in
              </Link>
              <Link
                href="/pricing#parents"
                onClick={() => setIsOpen(false)}
                className="btn btn-secondary w-full justify-center mt-2"
              >
                Start free as a parent
              </Link>
              <Link
                href="/for-centers#demo"
                onClick={() => setIsOpen(false)}
                className="btn btn-primary w-full justify-center"
              >
                Book a center demo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
