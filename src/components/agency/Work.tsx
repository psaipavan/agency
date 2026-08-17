import { ArrowUpRight } from "lucide-react";
import projectThree from "@/assets/project-3.png";
import projectFour from "@/assets/project-4.png";

import { Reveal } from "./Reveal";

const projects = [
  {
    title: "Raju Gari Biryani",
    category: "Digital experience + online ordering",
    year: "2025",
    image: projectThree,
    href: "https://www.rajugaribiryani.com/",
    alt: "Raju Gari Biryani restaurant website homepage",
  },
  {
    title: "Inizio Interiors",
    category: "Brand platform for a design studio",
    year: "2025",
    image: projectFour,
    href: "https://www.iniziointeriors.com/",
    alt: "Inizio Interiors studio website homepage",
  },
];

export function Work() {
  return (
    <section id="work" className="relative border-y border-border/40 bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-heading text-xs font-semibold uppercase tracking-widest text-primary">
              Selected work
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl">
              Work we recently shipped.
            </h2>
          </div>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 font-heading text-sm text-primary underline-offset-4 transition-colors hover:underline"
          >
            Start your project
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 100} className="h-full">
              <a
                href={project.href}
                target={project.href.startsWith("http") ? "_blank" : undefined}
                rel={project.href.startsWith("http") ? "noreferrer" : undefined}
                className="group block h-full cursor-pointer overflow-hidden rounded-lg glass lift"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.alt}
                    width={1200}
                    height={800}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="pointer-events-none absolute bottom-4 left-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    View project
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      {project.category}
                    </span>
                    <span className="font-heading text-xs text-muted-foreground">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="flex items-center gap-2 font-heading text-xl font-semibold transition-colors duration-300 group-hover:text-primary">
                    {project.title}
                    {project.href.startsWith("http") && (
                      <ArrowUpRight className="size-4 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    )}
                  </h3>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
