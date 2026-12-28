"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

type FormState = "idle" | "submitting" | "success" | "error";
const fieldClass = "mt-2 w-full border border-input bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";

export default function ContactHero({ className }: { className?: string }) {
  const [status, setStatus] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", company: "", service: "", budget: "", message: "", website: "",
  });
  const update = (key: keyof typeof form, value: string) => setForm((old) => ({ ...old, [key]: value }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "We could not send your enquiry.");
      setStatus("success");
      setFeedback("Thank you. Your enquiry has been sent to our team. We will review it and get back to you.");
      setForm({ name: "", email: "", company: "", service: "", budget: "", message: "", website: "" });
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <Section className={cn("bg-white py-16 md:py-24", className)}>
      <div className="mx-auto grid max-w-container grid-cols-1 items-start gap-12 px-4 lg:grid-cols-2 lg:gap-20">
        <div className="text-center lg:sticky lg:top-28 lg:text-left">
          <p className="mb-5 inline-flex border border-primary/25 bg-primary/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-primary">BUSINESS ENQUIRIES</p>
          <h1 className="mb-5 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl lg:text-5xl">Let&apos;s discuss what your business needs to build next.</h1>
          <p className="mx-auto mb-8 max-w-lg text-base leading-7 text-neutral-600 lg:mx-0 lg:text-lg">Tell us about your business challenge, software requirements, or automation opportunity. Our team will review your enquiry.</p>
          <div className="space-y-3 text-sm text-neutral-700">
            <p><span className="font-semibold text-neutral-950">Email</span> · connect@aliazadnetworks.com</p>
            <p><span className="font-semibold text-neutral-950">Enquiries</span> · Software engineering, AI automation and digital transformation</p>
          </div>
        </div>

        <div className="border border-neutral-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-7">
            <h2 className="text-xl font-semibold text-neutral-950">Send a business enquiry</h2>
            <p className="mt-2 text-sm text-neutral-600">Fields marked with * are required.</p>
          </div>
          <form onSubmit={submit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium text-neutral-800">Full name *
                <input className={fieldClass} autoComplete="name" required minLength={2} maxLength={100} value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your full name" />
              </label>
              <label className="block text-sm font-medium text-neutral-800">Business email *
                <input className={fieldClass} type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="name@company.com" />
              </label>
            </div>
            <label className="block text-sm font-medium text-neutral-800">Company name *
              <input className={fieldClass} autoComplete="organization" required minLength={2} maxLength={120} value={form.company} onChange={(e) => update("company", e.target.value)} placeholder="Your organisation" />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium text-neutral-800">Service of interest *
                <select className={fieldClass} required value={form.service} onChange={(e) => update("service", e.target.value)}>
                  <option value="">Select a service</option>
                  <option>AI-Driven Process Automation</option>
                  <option>Custom Software Development</option>
                  <option>Scalable Digital Transformation</option>
                  <option>Other business enquiry</option>
                </select>
              </label>
              <label className="block text-sm font-medium text-neutral-800">Estimated budget
                <select className={fieldClass} value={form.budget} onChange={(e) => update("budget", e.target.value)}>
                  <option value="">Prefer not to say</option>
                  <option>Below ₹50,000</option>
                  <option>₹50,000 – ₹2 lakh</option>
                  <option>₹2 lakh – ₹5 lakh</option>
                  <option>₹5 lakh – ₹10 lakh</option>
                  <option>₹10 lakh+</option>
                  <option>To be discussed</option>
                </select>
              </label>
            </div>
            <label className="block text-sm font-medium text-neutral-800">Tell us about your requirement *
              <textarea className={cn(fieldClass, "min-h-36 resize-y")} required minLength={20} maxLength={5000} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Describe the business challenge, what you want to build, and any important requirements." />
            </label>
            <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              <label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update("website", e.target.value)} /></label>
            </div>
            <p className="text-xs leading-5 text-neutral-500">By submitting this form, you agree that AliAzad Networks may use these details to respond to your business enquiry. Please do not include passwords or confidential credentials.</p>
            {feedback && <div role="status" aria-live="polite" className={cn("border px-4 py-3 text-sm", status === "success" ? "border-green-200 bg-green-50 text-green-800" : "border-red-200 bg-red-50 text-red-800")}>{feedback}</div>}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs text-neutral-500">Our team will review your message.</span>
              <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">{status === "submitting" ? "Sending..." : "Send enquiry"}</Button>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}
