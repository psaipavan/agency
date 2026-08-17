import { Check } from "lucide-react";

import { Reveal } from "./Reveal";

const plans = [
  {
    name: "Discovery sprint",
    description: "Two focused weeks to turn an idea or problem into a validated technical plan.",
    features: [
      "Problem framing and success metrics",
      "AI and automation opportunity mapping",
      "Architecture and data readiness review",
      "Clickable prototype of the core flow",
      "Costed delivery roadmap",
    ],
    cta: "Book a sprint",
    featured: false,
  },
  {
    name: "Build engagement",
    description: "End-to-end delivery of your product, platform or AI system by a senior team.",
    features: [
      "Everything in Discovery",
      "Product design and engineering",
      "AI agents, automation and integrations",
      "Secure cloud deployment and CI/CD",
      "Evaluation, observability and guardrails",
      "Handover, documentation and training",
    ],
    cta: "Scope a build",
    featured: true,
  },
  {
    name: "Ongoing partnership",
    description: "A long-term team that keeps improving what's live and ships what's next.",
    features: [
      "Dedicated squad on a monthly cadence",
      "Continuous iteration and new features",
      "Model, cost and performance tuning",
      "Security patching and reliability work",
      "Quarterly technology and AI roadmap",
    ],
    cta: "Talk partnership",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mb-16 max-w-2xl">
          <span className="font-heading text-xs font-semibold text-primary">How we work</span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Three ways to work with us.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Every engagement is scoped and agreed up front — clear outcomes, clear ownership, no
            open-ended discovery.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 90} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-lg border p-8 lift ${
                  plan.featured
                    ? "border-primary bg-surface-elevated shadow-[0_28px_70px_-40px_var(--color-primary)]"
                    : "glass"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-8 bg-primary rounded-md px-3 py-1 font-heading text-xs font-semibold text-primary-foreground">
                    Most common
                  </span>
                )}
                <h3 className="font-heading text-xl font-semibold">{plan.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
                <ul className="mt-8 flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-md px-5 py-3 text-center text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                    plan.featured
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_18px_38px_-18px_var(--color-primary)]"
                      : "border border-border bg-secondary text-secondary-foreground hover:border-primary/50 hover:bg-secondary/80"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
