import { Github, Twitter, Linkedin } from "lucide-react";

const footerLinks = {
  Capabilities: [
    "AI & AI agents",
    "Intelligent automation",
    "Custom software & SaaS",
    "Web & mobile apps",
  ],
  Company: ["About", "Work", "How we work", "Contact"],
  Resources: ["Insights", "Case studies", "Privacy Policy", "Terms"],
};

const socials = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border/40 bg-background py-16">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px section-seam"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2">
              <span className="font-heading text-lg font-bold tracking-tighter uppercase text-foreground">
                Aether<span className="text-primary">.</span>AI
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Ideas Into Intelligence. An AI-first digital and technology studio building
              intelligent, scalable systems for ambitious businesses.
            </p>
            <div className="mt-6 flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading text-sm font-semibold text-foreground">{title}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="inline-block text-sm text-muted-foreground transition-all duration-300 hover:translate-x-1 hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/40 pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Aether AI. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">Ideas Into Intelligence.</p>
        </div>
      </div>
    </footer>
  );
}
