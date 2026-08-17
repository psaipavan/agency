import { Bot, Workflow, Code2, Smartphone, Database, Sparkles } from "lucide-react";

import { Reveal } from "./Reveal";

const mainService = {
  eyebrow: "Our core practice",
  icon: Bot,
  title: "AI systems and agents that do real work",
  description:
    "We design and engineer applied AI — assistants, agents, and decision systems that plug into your existing tools, understand your data, and take action instead of just answering.",
  points: [
    "Discovery that starts with the business problem",
    "Custom AI agents wired into your systems",
    "Retrieval over your own documents and data",
    "Human-in-the-loop controls and guardrails",
    "Evaluation, monitoring and cost control",
    "Secure deployment on your cloud or ours",
  ],
};

const services = [
  {
    icon: Workflow,
    title: "Intelligent automation",
    description: "Workflows that remove manual steps across sales, ops and support.",
  },
  {
    icon: Code2,
    title: "Custom software & SaaS",
    description: "Platforms and products built to scale from first user to thousands.",
  },
  {
    icon: Smartphone,
    title: "Web & mobile apps",
    description: "Fast, well-crafted interfaces on every screen your users reach for.",
  },
  {
    icon: Database,
    title: "Data & integrations",
    description: "Pipelines, APIs and dashboards that make your data usable.",
  },
];

const addOns = [
  "R&D sprints on emerging models and tooling",
  "Technology and AI readiness assessments",
  "Fractional engineering and product leadership",
];

export function Services() {
  return (
    <section id="services" className="relative pt-10 pb-20 md:pt-12 md:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              What we do
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance md:text-4xl">
              From idea to intelligent, shipped technology.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            One senior team across strategy, design and engineering — so the thinking and the build
            never drift apart.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          {/* Main service */}
          <div className="flex flex-col rounded-lg glass-static p-8 md:col-span-7">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <mainService.icon className="size-3.5" aria-hidden="true" />
              {mainService.eyebrow}
            </span>
            <h3 className="mt-5 text-2xl font-bold md:text-3xl">{mainService.title}</h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
              {mainService.description}
            </p>

            <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
              {mainService.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 bg-card px-4 py-3.5 text-sm text-muted-foreground"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_18px_38px_-18px_var(--color-primary)]"
              >
                Start a conversation
              </a>
            </div>
          </div>

          {/* Other services */}
          <div className="grid gap-4 sm:grid-cols-2 md:col-span-5">
            {services.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} delay={index * 80} className="h-full">
                <div className="group h-full rounded-lg glass p-6 lift">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-border text-primary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-primary/60 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold transition-colors duration-300 group-hover:text-primary">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Emerging technology */}
        <div className="mt-4 rounded-lg glass-static p-6 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-semibold text-muted-foreground">
                <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
                Emerging technology
              </span>
              <h3 className="mt-4 text-xl font-bold md:text-2xl">
                Exploring what's next, before it becomes obvious.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                We keep a working practice around new models, agent frameworks and interfaces — and
                bring in only what earns its place in your stack.
              </p>
            </div>
            <ul className="grid gap-2 md:max-w-sm">
              {addOns.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-muted-foreground"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
