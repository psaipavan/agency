import { Brain, Layers, ShieldCheck } from "lucide-react";

const team = [
  { initials: "TR", name: "Tejaswini Reddy", role: "Founder" },
  { initials: "AM", name: "Alex Morgan", role: "Product design" },
  { initials: "DK", name: "David Kim", role: "AI engineering" },
  { initials: "SL", name: "Sofia Lopez", role: "Platform engineering" },
];

const values = [
  {
    icon: Brain,
    title: "Problem first, model second",
    description:
      "We start with the business outcome, then choose the technology that actually moves it — not the other way around.",
  },
  {
    icon: Layers,
    title: "Built to scale",
    description:
      "Everything we ship is engineered as a product: tested, observable, and ready for the next ten thousand users.",
  },
  {
    icon: ShieldCheck,
    title: "Trustworthy by design",
    description:
      "Guardrails, evaluations and clear human oversight so intelligent systems stay accountable in production.",
  },
];

const stats = [
  { value: "AI-first", label: "Every engagement" },
  { value: "2 wks", label: "Idea to prototype" },
  { value: "End-to-end", label: "Strategy to deployment" },
  { value: "1 day", label: "Response time" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-border/40 bg-surface py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 hidden size-[30rem] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-3xl lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="max-w-3xl">
          <span className="font-heading text-xs font-semibold uppercase tracking-widest text-primary">
            About us
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance md:text-5xl">
            An AI-first studio becoming a technology company.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
            We help businesses turn ideas and problems into intelligent digital solutions — AI
            agents, automation, custom software and data platforms. Today we build for clients; the
            long-term path is our own technology and AI products, shaped by everything we learn
            shipping.
          </p>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border/70 bg-border/60 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-background/70 px-6 py-7 transition-colors duration-300 hover:bg-secondary/60"
            >
              <dt className="font-heading text-2xl font-bold text-foreground md:text-3xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="group rounded-lg glass p-6">
              <div className="flex size-11 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                <value.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-lg border border-border/70 bg-background/50 p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h3 className="font-heading text-xl font-semibold">Meet the team</h3>
            <p className="text-sm text-muted-foreground">
              Senior people working directly on your product.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="group flex items-center gap-4 rounded-lg border border-border/70 bg-card/40 p-4 hover-glow"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-md border border-primary/50 bg-secondary font-heading text-sm font-bold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-foreground">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
