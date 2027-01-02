"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

type FormState = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "w-full px-4 py-3 rounded-lg border border-input bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition";

export default function ContactHero({ className }: { className?: string }) {
  const [status, setStatus] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
    website: "",
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm((old) => ({ ...old, [key]: value }));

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
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message || "We could not send your enquiry.");
      setStatus("success");
      setFeedback(
        "Thank you. Your enquiry has been sent to our team. We will review it and get back to you."
      );
      setForm({
        name: "",
        email: "",
        company: "",
        service: "",
        budget: "",
        message: "",
        website: "",
      });
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error ? error.message : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <Section className={cn("py-16 md:py-24 bg-white", className)}>
      <div className="max-w-container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 mb-6">
              <div className="flex items-center -space-x-2">
                <img
                  className="w-6 h-6 rounded-full border border-green-500"
                  src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=50"
                  alt="user"
                />
                <img
                  className="w-6 h-6 rounded-full border border-green-500"
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=50"
                  alt="user"
                />
                <img
                  className="w-6 h-6 rounded-full border border-orange-500"
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=50"
                  alt="user"
                />
              </div>
              <span className="text-xs text-orange-400">Join 100+ founders</span>
            </div>

            {/* Heading */}
            <h1 className="text-2xl md:text-3xl lg:text-5xl mb-4">
              Ready to Transform Your{" "}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Technology Experience?
              </span>
            </h1>

            {/* Description */}
            <p className="text-black text-sm md:text-base mb-8 max-w-md mx-auto lg:mx-0">
              Tell us what you want to automate or build. A solution engineer will reply within one buisness day with next steps
            </p>

            {/* Contact info */}
            <div className="space-y-4 text-sm text-neutral-700">
              <div>
                <p className="font-semibold text-neutral-950">Email</p>
                <p>connect@aliazadnetworks.com</p>
              </div>
              <div>
                <p className="font-semibold text-neutral-950">Office</p>
                <p>Stage 1, Indiranagar, Bengaluru, Karnataka 560038, India</p>
              </div>
              <div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-lg">
            <form onSubmit={submit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Full name *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Enter your full name"
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Business email *</label>
                <input
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="name@company.com"
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Company name *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  autoComplete="organization"
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                  placeholder="Your company name"
                  className={fieldClass}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-2">Service of interest *</label>
                  <select
                    required
                    value={form.service}
                    onChange={(e) => update("service", e.target.value)}
                    className={fieldClass}
                  >
                    <option value="">Select a service</option>
                    <option>AI-Driven Process Automation</option>
                    <option>Custom Software Development</option>
                    <option>Scalable Digital Transformation</option>
                    <option>Other business enquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Estimated budget</label>
                  <select
                    value={form.budget}
                    onChange={(e) => update("budget", e.target.value)}
                    className={fieldClass}
                  >
                    <option value="">Prefer not to say</option>
                    <option>Below ₹50,000</option>
                    <option>₹50,000 – ₹2 lakh</option>
                    <option>₹2 lakh – ₹5 lakh</option>
                    <option>₹5 lakh – ₹10 lakh</option>
                    <option>₹10 lakh+</option>
                    <option>To be discussed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Tell us about your requirement *</label>
                <textarea
                  placeholder="Describe your business problem, what you want to build, and any important requirements."
                  rows={5}
                  required
                  minLength={20}
                  maxLength={5000}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={cn(fieldClass, "resize-none min-h-36")}
                />
              </div>

              {/* Honeypot field for spam protection */}
              <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                <label>
                  Leave this field empty
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => update("website", e.target.value)}
                  />
                </label>
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "border px-4 py-3 rounded-lg text-sm",
                    status === "success"
                      ? "border-green-200 bg-green-50 text-green-800"
                      : "border-red-200 bg-red-50 text-red-800"
                  )}
                >
                  {feedback}
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <p className="text-xs text-muted-foreground text-center sm:text-left">
                  By submitting, you agree to our{" "}
                  <a href="/terms" className="text-primary hover:underline">
                    Terms
                  </a>{" "}
                  and{" "}
                  <a href="/privacy-policy" className="text-primary hover:underline">
                    Privacy Policy
                  </a>
                  .
                </p>
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "submitting"}
                  className="w-full sm:w-auto"
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
}