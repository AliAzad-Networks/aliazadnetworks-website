"use client";

import React, { useState, type FormEvent } from "react";
import { X, MessageCircle } from "lucide-react";

type FormState = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "w-full p-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary";

export default function FeedbackButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget; // capture before await
    setStatus("submitting");
    setFeedback("");

    const formData = new FormData(form);
    const payload = {
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message || "We could not send your feedback.");
      setStatus("success");
      setFeedback(result.message || "Thank you for your feedback. It has been delivered to our team.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  function closeModal() {
    setIsOpen(false);
    setStatus("idle");
    setFeedback("");
  }

  return (
    <>
      {/* Desktop button – vertical text */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-slate-900 text-white py-3 px-3 rounded-l-sm shadow-sm hover:bg-gray-900 transition-all duration-200 hidden md:flex items-center justify-center"
      >
        <span className="[writing-mode:vertical-rl] text-sm font-medium whitespace-nowrap">
          Feedback
        </span>
      </button>

      {/* Mobile button – small circular icon */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 bg-gray-800 text-white p-2 rounded-full shadow-lg hover:bg-gray-900 transition-all duration-200 flex md:hidden items-center justify-center"
      >
        <MessageCircle className="w-5 h-5" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-card rounded-md shadow-2xl w-full max-w-md p-6 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-bold mb-2">We value your feedback</h2>
            <p className="text-muted-foreground mb-6">
              Help us improve your experience. Share your thoughts or report an issue.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email *</label>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="name@company.com"
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Your feedback *</label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  maxLength={5000}
                  placeholder="Tell us what you think..."
                  className={`${fieldClass} resize-none`}
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`border px-4 py-3 rounded-lg text-sm ${
                    status === "success"
                      ? "border-green-200 bg-green-50 text-green-800"
                      : "border-red-200 bg-red-50 text-red-800"
                  }`}
                >
                  {feedback}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={status === "submitting"}
                  className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition disabled:opacity-50"
                >
                  {status === "submitting" ? "Sending..." : "Send feedback"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}