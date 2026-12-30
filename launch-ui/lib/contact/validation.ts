export type ContactPayload = {
  name: string; email: string; company: string; service: string;
  budget: string; message: string; website: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export function validateContactPayload(input: unknown):
  | { ok: true; data: ContactPayload }
  | { ok: false; message: string } {
  if (!input || typeof input !== "object") return { ok: false, message: "Please provide valid contact details." };
  const value = input as Record<string, unknown>;
  const data: ContactPayload = {
    name: clean(value.name, 100), email: clean(value.email, 254).toLowerCase(),
    company: clean(value.company, 120), service: clean(value.service, 100),
    budget: clean(value.budget, 80), message: clean(value.message, 5000),
    website: clean(value.website, 200),
  };
  if (data.name.length < 2) return { ok: false, message: "Please enter your full name." };
  if (!emailPattern.test(data.email) || /[\r\n]/.test(data.email)) return { ok: false, message: "Please enter a valid business email address." };
  if (data.company.length < 2) return { ok: false, message: "Please enter your company name." };
  if (!data.service) return { ok: false, message: "Please select the service you are interested in." };
  if (data.message.length < 20) return { ok: false, message: "Please provide more detail (at least 20 characters)." };
  return { ok: true, data };
}

export type FeedbackPayload = {
  email: string;
  message: string;
};

export function validateFeedbackPayload(input: unknown):
  | { ok: true; data: FeedbackPayload }
  | { ok: false; message: string } {
  if (!input || typeof input !== "object")
    return { ok: false, message: "Please provide valid feedback details." };

  const value = input as Record<string, unknown>;
  const data: FeedbackPayload = {
    email: clean(value.email, 254).toLowerCase(),
    message: clean(value.message, 5000),
  };

  if (!emailPattern.test(data.email) || /[\r\n]/.test(data.email))
    return { ok: false, message: "Please enter a valid email address." };
  if (data.message.length < 10)
    return { ok: false, message: "Please provide at least 10 characters of feedback." };

  return { ok: true, data };
}