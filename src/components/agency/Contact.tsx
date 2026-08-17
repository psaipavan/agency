import { useState, type FormEvent } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

// Business WhatsApp line, digits only (country code + number) for the wa.me link.
const WHATSAPP_NUMBER = "919177485834";

const services = [
  "AI systems & agents",
  "Intelligent automation",
  "Custom software & SaaS",
  "Web & mobile apps",
  "Data & integrations",
  "Something else",
];

const budgets = ["Under ₹10,000", "₹10,000 – ₹25,000", "₹25,000 – ₹50,000"];

const fieldClass =
  "w-full rounded-md border border-border bg-card/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-200 hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

type Enquiry = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

function buildWhatsAppMessage(enquiry: Enquiry) {
  return [
    "*New project enquiry — Aether AI*",
    "",
    `*Name:* ${enquiry.name}`,
    `*Email:* ${enquiry.email}`,
    `*Phone:* ${enquiry.phone}`,
    `*Service:* ${enquiry.service}`,
    `*Budget:* ${enquiry.budget}`,
    "",
    "*Project requirements:*",
    enquiry.message,
    "",
    "_Sent from the Aether AI website._",
  ].join("\n");
}

export function Contact() {
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: keyof Enquiry) => String(data.get(key) ?? "").trim();

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      buildWhatsAppMessage({
        name: field("name"),
        email: field("email"),
        phone: field("phone"),
        service: field("service"),
        budget: field("budget"),
        message: field("message"),
      }),
    )}`;
    setWhatsAppUrl(url);
    // Popup blockers can swallow this; the fallback link below always works.
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-y border-border/40 bg-surface py-24 md:py-32"
    >
      <div className="absolute inset-0 gradient-radial" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-32 top-1/3 hidden size-[26rem] rounded-full bg-primary/[0.07] blur-3xl float-slow lg:block"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <span className="font-heading text-xs font-semibold uppercase tracking-widest text-primary">
              Contact
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl">
              Tell us about the problem.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Share the idea or challenge you're working on and we'll come back within one business
              day with a clear view of how we'd approach it.
            </p>

            <div className="mt-10 space-y-4">
              {[
                { Icon: Mail, label: "Email us", value: "hello@aether.ai" },
                { Icon: Phone, label: "Call us", value: "+91 91774 85834" },
                {
                  Icon: MessageCircle,
                  label: "WhatsApp",
                  value: "+91 91774 85834",
                },
                {
                  Icon: MapPin,
                  label: "Location",
                  value: "Remote-first, working globally",
                },
              ].map(({ Icon, label, value }) => (
                <div
                  key={label}
                  className="group flex items-center gap-4 rounded-lg border border-transparent px-2 py-2 transition-colors duration-300 hover:border-border/70 hover:bg-card/40"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-card text-primary transition-all duration-300 group-hover:border-primary/60 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{label}</p>
                    <p className="font-medium text-foreground">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-lg glass p-6 sm:p-8">
            <div className="grid gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-medium">
                    Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    defaultValue=""
                    className={fieldClass}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="budget" className="text-sm font-medium">
                  Budget
                </label>
                <select id="budget" name="budget" required defaultValue="" className={fieldClass}>
                  <option value="" disabled>
                    Select a range
                  </option>
                  {budgets.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  What are you trying to solve?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us about your project, goals, and timeline..."
                  className={fieldClass}
                />
              </div>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_18px_38px_-18px_var(--color-primary)] active:translate-y-0"
              >
                Send on WhatsApp
                <Send className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>

              <p aria-live="polite" className="text-center text-xs text-muted-foreground">
                {whatsAppUrl ? (
                  <>
                    WhatsApp should be open with your details.{" "}
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                      Didn't open? Tap here
                    </a>
                    .
                  </>
                ) : (
                  "Your details open in WhatsApp as a ready-to-send message."
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
