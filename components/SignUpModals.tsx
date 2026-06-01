"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import Modal from "./Modal";
import { Baby, Users, ShieldCheck, Sparkles } from "lucide-react";

const parentSchema = z.object({
  parentName: z.string().min(2, "Please enter your name"),
  email: z.string().email("Valid email required"),
  childName: z.string().min(1, "Child's name"),
  childAge: z.string().min(1, "Age group"),
  villageSize: z.string().optional(),
});

type ParentForm = z.infer<typeof parentSchema>;

const centerSchema = z.object({
  centerName: z.string().min(2),
  contactName: z.string().min(2),
  email: z.string().email(),
  kidsCount: z.string(),
  city: z.string().min(2),
  message: z.string().optional(),
});

type CenterForm = z.infer<typeof centerSchema>;

// Parent Free Join Modal
export function ParentJoinModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<"form" | "success">("form");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ParentForm>({ resolver: zodResolver(parentSchema) });

  const onSubmit = async (data: ParentForm) => {
    // Simulate API
    await new Promise((r) => setTimeout(r, 650));
    toast.success("Welcome to your village, " + data.parentName.split(" ")[0] + "!", {
      description: "Your free account is ready. We've sent the magic link to " + data.email,
    });
    setStep("success");
    reset();
  };

  const handleClose = () => {
    setStep("form");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={step === "form" ? "Join your village — it's free" : ""} size="md">
      {step === "form" && (
        <>
          <p className="text-on-surface-variant -mt-2 mb-6 text-[15px]">
            Create your private family space in seconds. Invite grandparents, aunts, and your child's educators later.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label-sm block mb-1.5">Your name</label>
                <input {...register("parentName")} className="input" placeholder="Maya Chen" />
                {errors.parentName && <p className="text-xs text-error mt-1">{errors.parentName.message}</p>}
              </div>
              <div>
                <label className="label-sm block mb-1.5">Email</label>
                <input {...register("email")} type="email" className="input" placeholder="maya@family.com" />
                {errors.email && <p className="text-xs text-error mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label-sm block mb-1.5">Child's first name</label>
                <input {...register("childName")} className="input" placeholder="Lila" />
                {errors.childName && <p className="text-xs text-error mt-1">{errors.childName.message}</p>}
              </div>
              <div>
                <label className="label-sm block mb-1.5">Age group</label>
                <select {...register("childAge")} className="input">
                  <option value="">Select...</option>
                  <option>0–12 months</option>
                  <option>1–2 years</option>
                  <option>2–3 years</option>
                  <option>3–4 years</option>
                  <option>4–6 years</option>
                  <option>6–9 years</option>
                </select>
              </div>
            </div>

            <div>
              <label className="label-sm block mb-1.5">Who else will be in your village? (optional)</label>
              <input {...register("villageSize")} className="input" placeholder="Grandma + 2 aunts + nanny" />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary w-full mt-2"
            >
              {isSubmitting ? "Creating your village..." : "Create my free account"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                onClose();
                // In real app would navigate to upgrade
                window.location.href = "/pricing#parents";
              }}
              className="text-xs text-sage-green hover:underline"
            >
              Or explore Plus &amp; Premium first →
            </button>
          </div>

          <div className="mt-5 pt-5 border-t text-[12px] flex items-center justify-center gap-2 text-on-surface-variant">
            <ShieldCheck className="w-3.5 h-3.5" /> Your data stays private. Always. We never sell it.
          </div>
        </>
      )}

      {step === "success" && (
        <div className="text-center py-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center mb-6">
            <Baby className="w-8 h-8 text-on-secondary-container" />
          </div>
          <h4 className="font-serif text-2xl tracking-tight mb-2">You're in.</h4>
          <p className="text-on-surface-variant max-w-xs mx-auto">
            We've sent a secure link to your email. While you wait, invite your first circle member or explore the app.
          </p>
          <div className="flex gap-3 mt-8 justify-center">
            <button onClick={handleClose} className="btn btn-secondary">Explore the app demo</button>
            <a href="/pricing" className="btn btn-primary">See Plus benefits</a>
          </div>
        </div>
      )}
    </Modal>
  );
}

// Center Demo Request Modal
export function CenterDemoModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CenterForm>({ resolver: zodResolver(centerSchema) });

  const onSubmit = async (data: CenterForm) => {
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Demo request received", {
      description: `Thank you, ${data.contactName.split(" ")[0]}. Our team will contact you within 24 hours to schedule your private pilot walkthrough.`,
    });
    setSubmitted(true);
    reset();
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={!submitted ? "Book a private demo for your center" : ""} size="lg">
      {!submitted ? (
        <>
          <div className="flex items-center gap-3 text-sm text-sage-green mb-5">
            <Sparkles className="w-4 h-4" /> 30-minute live walkthrough • Pilot pricing available • UAE &amp; GCC priority
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            <div className="md:col-span-2">
              <label className="label-sm mb-1.5 block">Center / School name</label>
              <input {...register("centerName")} className="input" placeholder="Little Sprouts International" />
              {errors.centerName && <p className="text-xs text-error mt-1">{errors.centerName.message}</p>}
            </div>

            <div>
              <label className="label-sm mb-1.5 block">Your name</label>
              <input {...register("contactName")} className="input" placeholder="Aisha Rahman" />
              {errors.contactName && <p className="text-xs text-error mt-1">{errors.contactName.message}</p>}
            </div>
            <div>
              <label className="label-sm mb-1.5 block">Work email</label>
              <input {...register("email")} type="email" className="input" placeholder="aisha@school.ae" />
              {errors.email && <p className="text-xs text-error mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="label-sm mb-1.5 block">Number of children enrolled</label>
              <select {...register("kidsCount")} className="input">
                <option value="">Select range</option>
                <option>Under 50</option>
                <option>50–120</option>
                <option>120–250</option>
                <option>250–500</option>
                <option>500+</option>
              </select>
            </div>
            <div>
              <label className="label-sm mb-1.5 block">City / Country</label>
              <input {...register("city")} className="input" placeholder="Abu Dhabi, UAE" />
              {errors.city && <p className="text-xs text-error mt-1">{errors.city.message}</p>}
            </div>

            <div className="md:col-span-2">
              <label className="label-sm mb-1.5 block">Anything specific you'd like us to show? (optional)</label>
              <textarea {...register("message")} rows={3} className="input resize-y min-h-[88px]" placeholder="We are especially interested in attendance + rich media sharing for our parent community..." />
            </div>

            <div className="md:col-span-2 pt-3">
              <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
                {isSubmitting ? "Sending request..." : "Request my private demo"}
              </button>
              <p className="text-center text-[11px] text-on-surface-variant mt-3">
                We respect your time. No hard sell. Just a genuine walkthrough of how Aldea helps centers run better while delighting parents.
              </p>
            </div>
          </form>
        </>
      ) : (
        <div className="text-center py-8">
          <div className="mx-auto mb-5 w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center">
            <Users className="w-7 h-7 text-on-secondary-container" />
          </div>
          <div className="font-serif text-2xl tracking-tight mb-3">Thank you.</div>
          <p className="text-on-surface-variant max-w-sm mx-auto">
            Our partnerships lead will reach out within one business day to schedule a 30-minute private session tailored to your center's size and needs.
          </p>
          <button onClick={handleClose} className="btn btn-secondary mt-8">Back to site</button>
        </div>
      )}
    </Modal>
  );
}
