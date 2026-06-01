"use client";

import React from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
}

export default function Modal({ isOpen, onClose, title, children, size = "md" }: ModalProps) {
  if (!isOpen) return null;

  const sizes = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />

        {/* Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.985 }}
          transition={{ type: "spring", damping: 24, stiffness: 260 }}
          className={cn(
            "relative w-full modal p-8 md:p-10",
            sizes[size]
          )}
        >
          <button
            onClick={onClose}
            className="absolute right-5 top-5 text-on-surface-variant hover:text-on-surface p-1"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          {title && (
            <h3 className="font-serif text-2xl tracking-tight mb-6 pr-8">{title}</h3>
          )}

          {children}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
