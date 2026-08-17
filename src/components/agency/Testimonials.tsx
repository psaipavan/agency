import { Reveal } from "./Reveal";

const testimonials = [
  {
    quote:
      "They started with our actual bottleneck, not a model. The agent they shipped now handles most of our inbound triage on its own.",
    author: "Priya N.",
    role: "Operations lead, logistics platform",
  },
  {
    quote:
      "Rare mix of product thinking and deep engineering. We went from a rough idea to a working SaaS in a single quarter.",
    author: "Arjun M.",
    role: "Founder, B2B software",
  },
  {
    quote:
      "The automation work paid for itself inside two months, and everything came with monitoring so we can actually trust it.",
    author: "Sneha R.",
    role: "Director, services business",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mb-16 max-w-2xl">
          <span className="font-heading text-xs font-semibold uppercase tracking-widest text-primary">
            Testimonials
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Trusted with the work that matters.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.author} delay={index * 90} className="h-full">
              <figure className="group relative flex h-full flex-col overflow-hidden rounded-lg glass p-8 lift">
                <span
                  className="pointer-events-none absolute -right-2 -top-6 font-heading text-8xl leading-none text-primary/10 transition-colors duration-500 group-hover:text-primary/20"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <blockquote className="relative flex-1 text-lg leading-relaxed text-foreground">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-8 border-t border-border pt-6 transition-colors duration-300 group-hover:border-primary/40">
                  <p className="font-heading font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
